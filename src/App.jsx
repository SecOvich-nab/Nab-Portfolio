import React, { useState } from 'react';
import { 
  ThemeProvider, 
  createTheme, 
  CssBaseline, 
  GlobalStyles,
  Box, 
  Typography, 
  Button, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  Divider, 
  Card, 
  CardContent, 
  CardActions, 
  Avatar
} from '@mui/material';

// Icons
import WorkIcon from '@mui/icons-material/Work'; 
import InfoIcon from '@mui/icons-material/Info'; 
import PeopleIcon from '@mui/icons-material/People'; 
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MusicNoteIcon from '@mui/icons-material/MusicNote'; 
import CodeIcon from '@mui/icons-material/Code';
import LaunchIcon from '@mui/icons-material/Launch';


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
        },
      },
    },
  },
});

export default function App() {
  const [currentPage, setCurrentPage] = useState('projects'); 

  const personalInfo = {
    name: "Denis Nabatwa",
    tagline: "Security Engineer & PAM architect",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80", 
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      spotify: "https://open.spotify.com"
    }
  };

  const internalNavItems = [
    { id: 'projects', label: 'Projects', icon: <WorkIcon /> },
    { id: 'about', label: 'About Me', icon: <InfoIcon /> },
    { id: 'community', label: 'Community', icon: <PeopleIcon /> },
  ];

  const externalLinks = [
    { label: 'GitHub', icon: <GitHubIcon />, url: personalInfo.socials.github },
    { label: 'LinkedIn', icon: <LinkedInIcon />, url: personalInfo.socials.linkedin },
    { label: 'Spotify Profile', icon: <MusicNoteIcon />, url: personalInfo.socials.spotify },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      <GlobalStyles styles={{ 
        'html, body, #root': { 
          margin: 0, 
          padding: 0, 
          width: '100%', 
          maxWidth: '100% !important', 
          minWidth: '100%',
          overflowX: 'hidden'
        } 
      }} />
      
      {/* Strict 2-Column Parent Container */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', md: 'row' }, 
        minHeight: '100vh', 
        width: '100%',
        backgroundColor: 'background.default'
      }}>
        
        {/* ==============================================================
            COLUMN 1 (LEFT SIDEBAR): Fixed Compact Width
            ============================================================== */}
        <Box 
          component="div"
          sx={{ 
            width: { xs: '100%', sm: '320px', md: '290px' }, // Exactly sized to perfectly fit the content
            flexShrink: 0, // Prevents the sidebar from squishing on medium screens
            backgroundColor: 'background.paper',
            borderRight: { sm: '1px solid rgba(156, 39, 176, 0.15)' },
            borderBottom: { xs: '1px solid rgba(156, 39, 176, 0.15)', sm: 'none' },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            p: 4,
            position: { sm: 'sticky' }, // Pins sidebar strictly inside our 2-column flow on scroll
            height: { sm: '100vh' },
            top: 0,
            boxSizing: 'border-box'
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
                    selected={currentPage === item.id}
                    onClick={() => setCurrentPage(item.id)}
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
                    <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600 }} />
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
          component="div"
          sx={{ 
            flexGrow: 1, // Dynamically expands to absorb the rest of the window space
            p: { xs: 3, sm: 6, md: 8 }, 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'flex-start',
            minHeight: '100vh',
            boxSizing: 'border-box'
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
  const projects = [
    {
      title: "CyberArk PAM On-prem configuration",
      desc: "A step by step guide on implemented Idira On-prem PAM solution from vault installation, components setup and common troubleshooting scenarios.",
      tags: ["Powershell", "Active directory", "linux"],
      github: "https://github.com",
    },
    {
      title: "Microsoft active directory enterprise setup",
      desc: "A step by step design of an active directory environment complete with GPO policies and security hardening.",
      tags: ["Active Directory", "powershell", "Bash scripting"],
      github: "https://github.com",
    },
    {
      title: "Linux Enterprise System Directory",
      desc: "A step by step design of an enterprice linux AD environment complete with GPO policies and security hardening.Compliant with RHCSA certification requirements",
      tags: ["Linux"],
      github: "https://github.com",
    },
    {
      title: "Enterprise Cisco network Setup",
      desc: "Lightweight, pre-styled components utilizing dark purples and vivid crimson gradients out of the box.",
      tags: ["packet tracer"],
      github: "https://github.com",
    }
  ];

  return (
    <Box>
      <Typography variant="overline" color="primary" sx={{ letterSpacing: '2px', fontWeight: 'bold' }}>
        PORTFOLIO OVERVIEW
      </Typography>
      <Typography variant="h2" component="h1" gutterBottom sx={{ mt: 1, mb: 4, fontWeight: 900, background: 'linear-gradient(45deg, #FF1744 30%, #E040FB 90%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Projects
      </Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        {projects.map((proj, idx) => (
          <Box key={idx} sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', xl: 'calc(33.33% - 16px)' }, display: 'flex' }}>
            <Card sx={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <CardContent>
                <Typography variant="h5" component="h2" sx={{ mb: 1.5, fontWeight: 700 }}>
                  {proj.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph sx={{ minHeight: '50px' }}>
                  {proj.desc}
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
                <Button size="small" startIcon={<CodeIcon />} href={proj.github} target="_blank" color="primary">
                  Codebase
                </Button>
                <Button size="small" startIcon={<LaunchIcon />} color="secondary" href="/docs" target="_blank">
                  Launch Docs
                </Button>
              </CardActions>
            </Card>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function AboutView() {
  return (
    <Box>
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 800, color: 'text.primary' }}>
        About Me
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8, mb: 3 }}>
        I'm a security engineer with and more than 3 year of industry experience in IT starting from desktop support, software development and finally transitioning to Cybersecurity.
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8, mb: 4 }}>
        My goal is to construct a repository of easy to follow guides on implementation of most security and Privileged access management duties and technologies
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
        Skillset
      </Typography>
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        {['PAM', 'IAM', 'SOC', 'Networking', 'Programming'].map((tech) => (
          <Box key={tech} sx={{ px: 2, py: 1, bgcolor: 'rgba(156, 39, 176, 0.1)', border: '1px solid rgba(156, 39, 176, 0.3)', borderRadius: '20px', color: 'text.primary', fontWeight: 600, fontSize: '0.85rem' }}>
            {tech}
          </Box>
        ))}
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
      <Typography variant="body1" color="text.secondary" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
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