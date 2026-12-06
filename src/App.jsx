import React, { lazy, Suspense, useEffect, useState } from 'react';
import { 
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Collapse,
  createTheme,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ThemeProvider,
  Typography,
} from '@mui/material';
import {
  BrowserRouter,
  Link as RouterLink,
  Navigate,
  NavLink,
  useLocation,
} from 'react-router-dom';

// Icons
import WorkIcon from '@mui/icons-material/Work'; 
import InfoIcon from '@mui/icons-material/Info'; 
import PeopleIcon from '@mui/icons-material/People'; 
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MusicNoteIcon from '@mui/icons-material/MusicNote'; 
import CodeIcon from '@mui/icons-material/Code';
import LaunchIcon from '@mui/icons-material/Launch';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';


const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#D32F2F', 
    },
    secondary: {
      main: '#9C27B0', 
    },
    background: {
      default: '#120B18', 
      paper: '#1E122A', 
    },
    text: {
      primary: '#F3EAFB', 
      secondary: '#B39DDB', 
    },
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundColor: '#1E122A',
          backgroundImage: 'none',
          boxShadow: '0 4px 25px 0 rgba(0,0,0,0.4)',
          border: '1px solid rgba(156, 39, 176, 0.15)',
          transition: 'transform 0.2s ease, border-color 0.2s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            borderColor: 'rgba(211, 47, 47, 0.5)', 
          },
          '@media (prefers-reduced-motion: reduce)': {
            transition: 'none',
            '&:hover': { transform: 'none' },
          },
        },
      },
    },
  },
});

const DocumentationRoutes = lazy(() => import('./Documentation.jsx'));

const projects = [
  {
    title: 'CyberArk PAM On-prem configuration',
    description: 'A step-by-step guide to an on-prem PAM solution, from vault installation and component setup to common troubleshooting scenarios.',
    tags: ['PowerShell', 'Active Directory', 'Linux'],
    github: 'https://github.com',
    docs: '/docs/cyberark-pam',
  },
  {
    title: 'Microsoft Active Directory enterprise setup',
    description: 'A sample design for an Active Directory environment with Group Policy and security hardening.',
    tags: ['Active Directory', 'PowerShell', 'Bash scripting'],
    github: 'https://github.com',
    docs: '/docs/microsoft-active-directory',
  },
  {
    title: 'Linux Enterprise System Directory',
    description: 'A sample enterprise Linux and directory-services design, with security hardening and RHCSA-aligned topics.',
    tags: ['Linux'],
    github: 'https://github.com',
    docs: '/docs/linux-enterprise',
  },
  {
    title: 'Enterprise Cisco network setup',
    description: 'A sample enterprise network setup guide covering switching, routing, and validation.',
    tags: ['Cisco', 'Networking'],
    github: 'https://github.com',
    docs: '/docs/enterprise-cisco',
  },
];

const personalInfo = {
  name: 'Denis Nabatwa',
  tagline: 'Security Engineer & PAM architect',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80',
  socials: {
    github: 'https://github.com/SecOvich-nab',
    linkedin: 'https://linkedin.com',
    spotify: 'https://open.spotify.com',
  },
};

const internalNavItems = [
  { id: 'projects', label: 'Projects', path: '/projects', icon: <WorkIcon /> },
  { id: 'about', label: 'About Me', path: '/about', icon: <InfoIcon /> },
  { id: 'community', label: 'Community', path: '/community', icon: <PeopleIcon /> },
  { id: 'docs', label: 'Docs', path: '/docs', icon: <LaunchIcon /> },
];

const externalLinks = [
  { label: 'GitHub', icon: <GitHubIcon />, url: personalInfo.socials.github },
  { label: 'LinkedIn', icon: <LinkedInIcon />, url: personalInfo.socials.linkedin },
  { label: 'Spotify Profile', icon: <MusicNoteIcon />, url: personalInfo.socials.spotify },
];

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  );
}

function ScrollToTop() {
  const { pathname: currentPath } = useLocation();
  const pathname = currentPath.replace(/\/+$/, '') || '/';

  useEffect(() => {
    window.scrollTo(0, 0);
    const routeTitle = internalNavItems.find((item) => item.path === pathname)?.label
      ?? (pathname === '/docs' ? 'Documentation' : pathname.startsWith('/docs/') ? 'Guide' : 'Page not found');
    document.title = `${routeTitle} | Denis Nabatwa`;
  }, [pathname]);

  return null;
}

function AppContent() {
  const location = useLocation();
  const pathname = location.pathname.replace(/\/+$/, '') || '/';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentPage = internalNavItems.find((item) => item.path === pathname)?.id;

  if (pathname === '/') {
    return <Navigate to="/projects" replace />;
  }

  if (pathname === '/docs' || pathname.startsWith('/docs/')) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Suspense fallback={
          <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', backgroundColor: 'background.default' }}>
            <Typography color="text.secondary">Loading documentation…</Typography>
          </Box>
        }>
          <DocumentationRoutes />
        </Suspense>
      </ThemeProvider>
    );
  }

  if (!currentPage || currentPage === 'docs') {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <PageNotFound />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        minHeight: '100vh',
        width: '100%',
        backgroundColor: 'background.default',
      }}>
        <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1, p: 1.5, borderBottom: '1px solid rgba(156, 39, 176, 0.2)' }}>
          <IconButton aria-label="Open navigation menu" onClick={() => setMobileMenuOpen(true)} color="inherit">
            <MenuIcon />
          </IconButton>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            {internalNavItems.find((item) => item.id === currentPage)?.label}
          </Typography>
        </Box>

        <Drawer
          anchor="left"
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { width: 290, backgroundColor: 'background.paper' },
          }}
        >
          <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 1.5 }}>
                Explore Pages
              </Typography>
              <IconButton aria-label="Close navigation menu" onClick={() => setMobileMenuOpen(false)} color="inherit">
                <CloseIcon />
              </IconButton>
            </Box>
            <List>
              {internalNavItems.map((item) => (
                <ListItem disablePadding key={item.id} sx={{ mb: 0.5 }}>
                  <ListItemButton
                    component={NavLink}
                    to={item.path}
                    selected={currentPage === item.id}
                    onClick={() => setMobileMenuOpen(false)}
                    sx={{
                      borderRadius: 2,
                      '&.Mui-selected': {
                        backgroundColor: 'rgba(211, 47, 47, 0.15)',
                        borderLeft: '4px solid #D32F2F',
                        '&:hover': { backgroundColor: 'rgba(211, 47, 47, 0.25)' },
                        '.MuiListItemIcon-root': { color: '#D32F2F' },
                      },
                    }}
                  >
                    <ListItemIcon sx={{ color: 'text.secondary', minWidth: 40 }}>{item.icon}</ListItemIcon>
                    <ListItemText primary={item.label} slotProps={{ primary: { fontWeight: 600 } }} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
            <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.08)' }} />
            <Typography variant="overline" sx={{ px: 2, color: 'text.secondary', fontWeight: 700, letterSpacing: 1.5 }}>
              Connect
            </Typography>
            <List>
              {externalLinks.map((link) => (
                <ListItem disablePadding key={link.label}>
                  <ListItemButton component="a" href={link.url} target="_blank" rel="noopener noreferrer" sx={{ borderRadius: 2 }}>
                    <ListItemIcon sx={{ color: 'text.secondary', minWidth: 40 }}>{link.icon}</ListItemIcon>
                    <ListItemText primary={link.label} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>

        <Box
          component="aside"
          sx={{
            display: { xs: 'none', md: 'flex' },
            width: 290,
            flexShrink: 0,
            backgroundColor: 'background.paper',
            borderRight: '1px solid rgba(156, 39, 176, 0.15)',
            flexDirection: 'column',
            justifyContent: 'space-between',
            p: 4,
            position: 'sticky',
            height: '100vh',
            top: 0,
            boxSizing: 'border-box',
            overflowY: 'auto',
          }}
        >
          <Box>
            {/* Bio */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4, textAlign: 'center' }}>
              <Avatar 
                src={personalInfo.avatar} 
                alt={personalInfo.name}
                sx={{ width: 90, height: 90, mb: 2, border: '3px solid #D32F2F', boxShadow: '0px 0px 20px rgba(211, 47, 47, 0.4)' }}
              />
              <Typography variant="h5" color="text.primary" gutterBottom sx={{ fontWeight: 700 }}>
                {personalInfo.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {personalInfo.tagline}
              </Typography>
            </Box>

            <Divider sx={{ mb: 3, borderColor: 'rgba(255, 255, 255, 0.08)' }} />

            {/* Nav */}
            <Typography variant="overline" sx={{ px: 2, color: 'primary.main', fontWeight: 800, letterSpacing: 1.5 }}>
              Explore Pages
            </Typography>
            <List sx={{ mb: 3 }}>
              {internalNavItems.map((item) => (
                <ListItem disablePadding key={item.id} sx={{ mb: 0.5 }}>
                  <ListItemButton 
                    component={NavLink}
                    to={item.path}
                    selected={currentPage === item.id}
                    sx={{
                      borderRadius: 2,
                      '&.Mui-selected': {
                        backgroundColor: 'rgba(211, 47, 47, 0.15)',
                        borderLeft: '4px solid #D32F2F',
                        '&:hover': { backgroundColor: 'rgba(211, 47, 47, 0.25)' },
                        '.MuiListItemIcon-root': { color: '#D32F2F' }
                      },
                    }}
                  >
                    <ListItemIcon sx={{ color: 'text.secondary', minWidth: 40 }}>
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText primary={item.label} slotProps={{ primary: { fontWeight: 600 } }} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>

            <Divider sx={{ mb: 3, borderColor: 'rgba(255, 255, 255, 0.08)' }} />

            {/* Links */}
            <Typography variant="overline" sx={{ px: 2, color: 'text.secondary', fontWeight: 700, letterSpacing: 1.5 }}>
              Connect Linkout
            </Typography>
            <List>
              {externalLinks.map((link) => (
                <ListItem disablePadding key={link.label}>
                  <ListItemButton 
                    component="a" 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    sx={{ 
                      borderRadius: 2,
                      '&:hover': { 
                        backgroundColor: 'rgba(156, 39, 176, 0.1)',
                        '.MuiListItemIcon-root': { color: 'secondary.main' }
                      } 
                    }}
                  >
                    <ListItemIcon sx={{ color: 'text.secondary', minWidth: 40 }}>
                      {link.icon}
                    </ListItemIcon>
                    <ListItemText primary={link.label} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>

          <Box sx={{ mt: 3 }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', opacity: 0.6 }}>
              © 2026 {personalInfo.name}
            </Typography>
          </Box>
        </Box>

        {/* ==============================================================
            COLUMN 2 (BODY CONTAINER): Takes up 100% of the remaining width
            ============================================================== */}
        <Box
          component="main"
          sx={{ 
            flexGrow: 1,
            minWidth: 0,
            p: { xs: 3, sm: 6, md: 8 }, 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'flex-start',
            minHeight: '100vh',
            boxSizing: 'border-box',
          }}
        >
          {currentPage === 'projects' && <ProjectsView />}
          {currentPage === 'about' && <AboutView />}
          {currentPage === 'community' && <CommunityView />}
        </Box>

      </Box>
    </ThemeProvider>
  );
}

/* ==========================================
   RIGHT SIDE VIEWS
========================================== */

function ProjectsView() {
  return (
    <Box>
      <Typography variant="overline" color="primary" sx={{ letterSpacing: '2px', fontWeight: 'bold' }}>
        PORTFOLIO OVERVIEW
      </Typography>
      <Typography variant="h2" component="h1" gutterBottom sx={{ mt: 1, mb: 2, fontWeight: 900, background: 'linear-gradient(45deg, #FF1744 30%, #E040FB 90%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Projects
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 720 }}>
        Explore practical infrastructure and security projects, with step-by-step documentation for each guide.
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', xl: 'repeat(3, minmax(0, 1fr))' }, gap: 3 }}>
        {projects.map((proj) => (
          <Card key={proj.title} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 0 }}>
              <CardContent>
                <Typography variant="h5" component="h2" sx={{ mb: 1.5, fontWeight: 700 }}>
                  {proj.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ minHeight: '4.5em', lineHeight: 1.6 }}>
                  {proj.description}
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.8, flexWrap: 'wrap', mt: 2 }}>
                  {proj.tags.map((tag) => (
                    <Box key={tag} sx={{ px: 1.5, py: 0.5, bgcolor: 'rgba(211, 47, 47, 0.1)', border: '1px solid rgba(211, 47, 47, 0.2)', borderRadius: '4px', color: 'primary.main', fontSize: '0.75rem', fontWeight: 700 }}>
                      {tag}
                    </Box>
                  ))}
                </Box>
              </CardContent>
              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button size="small" startIcon={<CodeIcon />} href={proj.github} target="_blank" rel="noopener noreferrer" color="primary" aria-label={`Open ${proj.title} codebase in a new tab`}>
                  Codebase
                </Button>
                <Button
                  component={RouterLink}
                  to={proj.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  startIcon={<LaunchIcon />}
                  color="secondary"
                  aria-label={`Open ${proj.title} documentation in a new tab`}
                >
                  Launch Docs
                </Button>
              </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

function AboutView() {
  const [selectedSkill, setSelectedSkill] = useState('PAM');
  const skills = [
    {
      name: 'PAM',
      description: 'CyberArk administration and engineering, including vault and safe configuration, privileged account onboarding, platform management, CPM and PSM components, access policies, and troubleshooting. Focused on implementing and maintaining secure privileged access across enterprise environments.',
      certifications: ['CyberArk Defender', 'CyberArk Sentry'],
    },
    {
      name: 'IAM',
      description: 'Managing identity lifecycles and access across systems, from account provisioning and deprovisioning to role-based access and authentication. Emphasizes least-privilege access, consistent policies, and secure identity operations.',
      tools: ['SailPoint IGA'],
    },
    {
      name: 'SOC',
      description: 'Monitoring and investigating security events by reviewing alerts, analyzing logs, and supporting incident triage and response. Focused on recognizing suspicious activity, documenting findings, and improving security monitoring.',
      tools: ['LogRhythm'],
    },
    {
      name: 'Networking',
      description: 'Building and troubleshooting network environments using core concepts such as TCP/IP, routing, switching, DNS, and segmentation. Applies these fundamentals to reliable connectivity and secure network design.',
      competencies: ['Cisco CCNA'],
    },
    {
      name: 'Programming',
      description: 'Using programming and scripting to build practical tools, automate repeatable tasks, and solve technical problems. Focused on clear, maintainable code that supports software and security workflows.',
      competencies: ['Java', 'Python', 'JavaScript', 'HTML', 'CSS'],
    },
  ];
  const selectedSkillDetails = skills.find((skill) => skill.name === selectedSkill);

  return (
    <Box>
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 800, color: 'text.primary' }}>
        About Me
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', lineHeight: 1.8, mb: 3 }}>
        I’m a security engineer with more than three years of IT experience, beginning in desktop support, moving into software development, and ultimately transitioning to cybersecurity.
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', lineHeight: 1.8, mb: 4 }}>
        My goal is to build a repository of clear, practical guides to security and privileged access management practices and technologies.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
        Skillset
      </Typography>
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        {skills.map((skill) => (
          <Button
            key={skill.name}
            aria-expanded={selectedSkill === skill.name}
            aria-controls="skill-details"
            onClick={() => setSelectedSkill(selectedSkill === skill.name ? null : skill.name)}
            sx={{
              px: 2,
              py: 1,
              bgcolor: selectedSkill === skill.name ? 'rgba(156, 39, 176, 0.25)' : 'rgba(156, 39, 176, 0.1)',
              border: '1px solid rgba(156, 39, 176, 0.3)',
              borderRadius: '20px',
              color: 'text.primary',
              fontWeight: 600,
              fontSize: '0.85rem',
              '&:hover': { bgcolor: 'rgba(156, 39, 176, 0.2)' },
            }}
          >
            {skill.name}
          </Button>
        ))}
      </Box>
      <Box id="skill-details" aria-live="polite">
        <Collapse in={Boolean(selectedSkillDetails)} timeout="auto" unmountOnExit>
          {selectedSkillDetails && (
            <Card sx={{ mt: 3 }}>
              <CardContent>
                <Typography variant="h6" component="h3" sx={{ mb: 1, fontWeight: 700 }}>
                  {selectedSkillDetails.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {selectedSkillDetails.description}
                </Typography>
                {selectedSkillDetails.certifications && (
                  <>
                    <Typography variant="subtitle1" component="h4" sx={{ mt: 2, fontWeight: 700 }}>
                      Certifications
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedSkillDetails.certifications.join(' · ')}
                    </Typography>
                  </>
                )}
                {selectedSkillDetails.tools && (
                  <>
                    <Typography variant="subtitle1" component="h4" sx={{ mt: 2, fontWeight: 700 }}>
                      Tools
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedSkillDetails.tools.join(' · ')}
                    </Typography>
                  </>
                )}
                {selectedSkillDetails.competencies && (
                  <>
                    <Typography variant="subtitle1" component="h4" sx={{ mt: 2, fontWeight: 700 }}>
                      Competencies
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedSkillDetails.competencies.join(' · ')}
                    </Typography>
                  </>
                )}
              </CardContent>
            </Card>
          )}
        </Collapse>
      </Box>
    </Box>
  );
}

function CommunityView() {
  return (
    <Box>
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 800, color: 'text.primary', mb: 2 }}>
        Community
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', lineHeight: 1.8, mb: 2 }}>
        Welcome to my digital neighborhood! I actively contribute to open-source systems, host monthly development chats, and publish writeups breaking down UI styling tricks.
      </Typography>
      
      <Box sx={{ mt: 4, p: 3, bgcolor: 'rgba(211, 47, 47, 0.05)', borderRadius: '12px', border: '1px solid rgba(211, 47, 47, 0.15)' }}>
        <Typography variant="h6" color="primary.main" gutterBottom sx={{ fontWeight: 700 }}>
          Latest Event
        </Typography>
        <Typography variant="body2" color="text.primary">
          Weekly Open-Source Sprints — Every Friday at 6:00 PM EST. Hop on our Discord or drop a pull request on our main repository.
        </Typography>
      </Box>
    </Box>
  );
}

function PageNotFound() {
  return (
    <Box component="main" sx={{ minHeight: '100vh', p: { xs: 3, sm: 6 }, backgroundColor: 'background.default' }}>
      <Typography variant="h3" component="h1" sx={{ mb: 2 }}>
        Page not found
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        The page you requested does not exist.
      </Typography>
      <Button component={RouterLink} to="/projects" variant="contained">
        Back to projects
      </Button>
    </Box>
  );
}
