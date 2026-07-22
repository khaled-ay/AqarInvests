import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { INITIAL_PROJECTS } from './src/data/mockProjects.js';
import { InvestmentProject, ProjectSubmission } from './src/types.js';

const DB_FILE = path.join(process.cwd(), 'projects-db.json');

// Initialize in-memory storage from persistent file or seed data
let projects: InvestmentProject[] = [];

function loadProjects() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      projects = JSON.parse(data);
      console.log(`[Server] Loaded ${projects.length} projects from storage file.`);
    } else {
      projects = [...INITIAL_PROJECTS];
      saveProjects();
      console.log(`[Server] Initialized ${projects.length} seed projects.`);
    }
  } catch (err) {
    console.error('[Server] Failed to load persistent projects, using seed data:', err);
    projects = [...INITIAL_PROJECTS];
  }
}

function saveProjects() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(projects, null, 2), 'utf-8');
  } catch (err) {
    console.error('[Server] Failed to save projects to file:', err);
  }
}

loadProjects();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // GET /api/projects - list projects with filters
  app.get('/api/projects', (req, res) => {
    const { status, category, city, minPrice, maxPrice, search, featured, admin } = req.query;

    let filtered = [...projects];

    // Status filtering
    if (admin === 'true') {
      if (status && typeof status === 'string' && status !== 'all') {
        filtered = filtered.filter(p => p.status === status);
      }
    } else {
      // Public user: show only approved projects
      filtered = filtered.filter(p => p.status === 'approved');
    }

    if (category && typeof category === 'string' && category !== 'all') {
      filtered = filtered.filter(p => p.category === category);
    }

    if (city && typeof city === 'string' && city !== 'all') {
      filtered = filtered.filter(p => p.location.city.toLowerCase() === city.toLowerCase());
    }

    if (minPrice && !isNaN(Number(minPrice))) {
      filtered = filtered.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice && !isNaN(Number(maxPrice))) {
      filtered = filtered.filter(p => p.price <= Number(maxPrice));
    }

    if (featured === 'true') {
      filtered = filtered.filter(p => p.featured);
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
      const q = search.toLowerCase().trim();
      filtered = filtered.filter(p => 
        p.title.en.toLowerCase().includes(q) ||
        p.title.ar.toLowerCase().includes(q) ||
        p.shortDescription.en.toLowerCase().includes(q) ||
        p.shortDescription.ar.toLowerCase().includes(q) ||
        p.location.city.toLowerCase().includes(q) ||
        p.location.country.toLowerCase().includes(q)
      );
    }

    res.json(filtered);
  });

  // GET /api/projects/:id
  app.get('/api/projects/:id', (req, res) => {
    const project = projects.find(p => p.id === req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
  });

  // POST /api/projects - Submit new project
  app.post('/api/projects', (req, res) => {
    const body: ProjectSubmission = req.body;

    if (!body.titleEn || !body.price || !body.contactName || (!body.whatsapp && !body.phone)) {
      return res.status(400).json({ error: 'Missing required project details or contact information' });
    }

    const defaultImages = [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ];

    const newProject: InvestmentProject = {
      id: `proj-${Date.now()}`,
      title: {
        en: body.titleEn,
        ar: body.titleAr || body.titleEn
      },
      shortDescription: {
        en: body.shortDescriptionEn || body.titleEn,
        ar: body.shortDescriptionAr || body.shortDescriptionEn || body.titleEn
      },
      fullDescription: {
        en: body.fullDescriptionEn || body.shortDescriptionEn || body.titleEn,
        ar: body.fullDescriptionAr || body.shortDescriptionAr || body.titleEn
      },
      category: body.category || 'residential',
      price: Number(body.price),
      minInvestment: Number(body.minInvestment) || Math.round(Number(body.price) * 0.1),
      expectedRoi: body.expectedRoi || '8% - 12%',
      location: {
        city: body.city || 'Dubai',
        country: body.country || 'UAE',
        address: {
          en: body.addressEn || `${body.city || 'Dubai'}, ${body.country || 'UAE'}`,
          ar: body.addressAr || body.addressEn || `${body.city || 'Dubai'}, ${body.country || 'UAE'}`
        }
      },
      images: (body.images && body.images.length > 0) ? body.images : defaultImages,
      specs: {
        totalArea: body.totalArea || undefined,
        unitsAvailable: body.unitsAvailable ? Number(body.unitsAvailable) : undefined,
        completionDate: body.completionDate || undefined,
        developerName: body.developerName || undefined,
        guaranteedYield: body.guaranteedYield || undefined,
        paymentPlan: (body.paymentPlanEn || body.paymentPlanAr) ? {
          en: body.paymentPlanEn || body.paymentPlanAr || '',
          ar: body.paymentPlanAr || body.paymentPlanEn || ''
        } : undefined
      },
      contact: {
        type: body.contactType || 'owner',
        name: body.contactName,
        companyName: body.companyName || undefined,
        phone: body.phone || body.whatsapp,
        whatsapp: body.whatsapp || body.phone,
        email: body.email
      },
      status: 'pending', // Submissions require admin approval
      featured: false,
      submittedAt: new Date().toISOString()
    };

    projects.unshift(newProject);
    saveProjects();

    res.status(201).json({
      message: 'Project submitted successfully. It will be reviewed by admin before appearing on the public website.',
      project: newProject
    });
  });

  // PATCH /api/projects/:id/status - Admin status update or feature toggle
  app.patch('/api/projects/:id/status', (req, res) => {
    const { id } = req.params;
    const { status, featured } = req.body;

    const project = projects.find(p => p.id === id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    if (status && ['pending', 'approved', 'rejected'].includes(status)) {
      project.status = status;
      if (status === 'approved' && !project.approvedAt) {
        project.approvedAt = new Date().toISOString();
      }
    }

    if (typeof featured === 'boolean') {
      project.featured = featured;
    }

    saveProjects();
    res.json({ message: 'Project updated successfully', project });
  });

  // DELETE /api/projects/:id - Delete project
  app.delete('/api/projects/:id', (req, res) => {
    const { id } = req.params;
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const removed = projects.splice(index, 1)[0];
    saveProjects();

    res.json({ message: 'Project deleted successfully', id: removed.id });
  });

  // GET /api/stats
  app.get('/api/stats', (req, res) => {
    const total = projects.length;
    const approved = projects.filter(p => p.status === 'approved').length;
    const pending = projects.filter(p => p.status === 'pending').length;
    const rejected = projects.filter(p => p.status === 'rejected').length;

    const totalInvestmentValue = projects
      .filter(p => p.status === 'approved')
      .reduce((acc, curr) => acc + curr.price, 0);

    res.json({
      total,
      approved,
      pending,
      rejected,
      totalInvestmentValue
    });
  });

  // Vite middleware in dev mode
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Real Estate Project Portal server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
