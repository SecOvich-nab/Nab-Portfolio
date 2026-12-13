import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardActions,
  CardContent,
  IconButton,
  InputAdornment,
  LinearProgress,
  Link as MuiLink,
  List,
  ListItem,
  Paper,
  Snackbar,
  TextField,
  Typography,
} from '@mui/material';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import SearchIcon from '@mui/icons-material/Search';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { Link as RouterLink, useLocation } from 'react-router-dom';

const ATTACHMENT_DATABASE = 'portfolio-documentation';
const ATTACHMENT_STORE = 'attachments';

function openAttachmentDatabase() {
  if (!window.indexedDB) {
    return Promise.reject(new Error('This browser does not support local file storage.'));
  }

  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(ATTACHMENT_DATABASE, 1);
    request.onupgradeneeded = () => {
      const store = request.result.createObjectStore(ATTACHMENT_STORE, { keyPath: 'id' });
      store.createIndex('pageSlug', 'pageSlug');
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open browser file storage.'));
    request.onblocked = () => reject(new Error('Close other open tabs of this site, then try again.'));
  });
}

function runAttachmentTransaction(mode, operation) {
  return openAttachmentDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(ATTACHMENT_STORE, mode);
    const request = operation(transaction.objectStore(ATTACHMENT_STORE));
    transaction.oncomplete = () => {
      database.close();
      resolve(request.result);
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error('The browser could not save the file.'));
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error('The browser could not save the file.'));
    };
  }));
}

function getPageAttachments(pageSlug) {
  return runAttachmentTransaction('readonly', (store) => store.index('pageSlug').getAll(pageSlug));
}

function saveAttachment(attachment) {
  return runAttachmentTransaction('readwrite', (store) => store.add(attachment));
}

function deleteAttachment(id) {
  return runAttachmentTransaction('readwrite', (store) => store.delete(id));
}

const documentationPages = [
  {
    slug: 'cyberark-pam',
    title: 'CyberArk PAM DIY',
    summary: 'A practical placeholder guide to planning and maintaining a privileged access environment.',
    sections: [
      {
        id: 'plan-the-environment',
        title: 'Plan the environment',
        body: 'Sample guide content: confirm the supported CyberArk version, component requirements, access model, and recovery plan before beginning an implementation.',
      },
      {
        id: 'configure-the-vault',
        title: 'Configure the vault and safes',
        body: 'Sample guide content: document safe ownership, membership, permissions, retention, and audit requirements. Validate each change against your organization’s approved design.',
        code: '# Example placeholder only\n$vaultName = "ExampleVault"\n$safeName = "ExampleSafe"',
      },
      {
        id: 'onboard-accounts',
        title: 'Onboard privileged accounts',
        body: 'Sample guide content: select the correct platform, confirm account dependencies, and test password management and session access with a non-production account.',
      },
      {
        id: 'validate-and-troubleshoot',
        title: 'Validate and troubleshoot',
        body: 'Sample guide content: review component health, audit events, and connection tests. Record common failure symptoms and the approved recovery procedure.',
      },
    ],
  },
  {
    slug: 'microsoft-active-directory',
    title: 'Microsoft Active Directory DIY',
    summary: 'A sample walkthrough for designing, configuring, and validating an Active Directory environment.',
    sections: [
      {
        id: 'design-the-directory',
        title: 'Design the directory',
        body: 'Sample guide content: define the forest and domain structure, naming conventions, DNS plan, administrative roles, and recovery requirements.',
      },
      {
        id: 'configure-domain-services',
        title: 'Configure domain services',
        body: 'Sample guide content: document domain controller prerequisites, DNS configuration, replication expectations, and the checks used after deployment.',
        code: '# Example read-only PowerShell check\nGet-ADDomain | Select-Object DNSRoot, Forest',
      },
      {
        id: 'apply-group-policies',
        title: 'Apply Group Policy',
        body: 'Sample guide content: organize policies by scope, test changes in a pilot organizational unit, and document the expected security settings.',
      },
      {
        id: 'verify-and-back-up',
        title: 'Verify and back up',
        body: 'Sample guide content: review replication and service health, confirm backups are usable, and record a routine maintenance checklist.',
      },
    ],
  },
  {
    slug: 'linux-enterprise',
    title: 'Linux Enterprise DIY',
    summary: 'A sample checklist for preparing and maintaining a secure enterprise Linux system.',
    sections: [
      {
        id: 'prepare-the-host',
        title: 'Prepare the host',
        body: 'Sample guide content: select a supported distribution, record hardware and storage requirements, and define the host naming and network plan.',
      },
      {
        id: 'configure-identity-and-access',
        title: 'Configure identity and access',
        body: 'Sample guide content: document local and centralized identity sources, administrator access, SSH policy, and the process for reviewing access.',
        code: '# Example read-only system checks\nhostnamectl\nip address show',
      },
      {
        id: 'harden-the-system',
        title: 'Harden the system',
        body: 'Sample guide content: apply approved updates, remove unnecessary services, configure host firewall rules, and verify audit logging.',
      },
      {
        id: 'maintain-and-troubleshoot',
        title: 'Maintain and troubleshoot',
        body: 'Sample guide content: establish a patch cadence, monitor capacity and service health, and capture tested recovery steps for common issues.',
      },
    ],
  },
  {
    slug: 'enterprise-cisco',
    title: 'Enterprise Cisco DIY',
    summary: 'A sample network setup guide covering design, configuration, and validation milestones.',
    sections: [
      {
        id: 'design-the-network',
        title: 'Design the network',
        body: 'Sample guide content: map network segments, address ranges, device roles, routing boundaries, and management access requirements.',
      },
      {
        id: 'configure-switching',
        title: 'Configure switching',
        body: 'Sample guide content: document VLAN assignments, trunk requirements, and approved port settings. Test changes in a controlled maintenance window.',
        code: '! Example read-only Cisco IOS checks\nshow ip interface brief\nshow vlan brief',
      },
      {
        id: 'configure-routing-and-security',
        title: 'Configure routing and security',
        body: 'Sample guide content: record routing intent, management-plane protections, access-control policy, and how to review changes before deployment.',
      },
      {
        id: 'verify-connectivity',
        title: 'Verify connectivity',
        body: 'Sample guide content: use approved connectivity checks, inspect device health and logs, and retain a tested rollback plan.',
      },
    ],
  },
];

export default function DocumentationRoutes() {
  const { pathname: currentPath } = useLocation();
  const pathname = currentPath.replace(/\/+$/, '') || '/';

  if (pathname === '/docs') {
    return <DocumentationIndex />;
  }

  const slug = pathname.slice('/docs/'.length);
  const page = documentationPages.find((documentationPage) => documentationPage.slug === slug);

  return page ? <DocumentationPage key={page.slug} page={page} /> : <DocumentationNotFound />;
}

function DocumentationIndex() {
  const [search, setSearch] = useState('');
  const filteredPages = documentationPages.filter((page) => (
    `${page.title} ${page.summary}`.toLowerCase().includes(search.trim().toLowerCase())
  ));

  return (
    <DocumentationShell>
      <Breadcrumbs aria-label="Breadcrumb" sx={{ mb: 3 }}>
        <MuiLink component={RouterLink} to="/projects" color="text.secondary" underline="hover">
          Portfolio
        </MuiLink>
        <Typography color="text.primary">Documentation</Typography>
      </Breadcrumbs>
      <Typography variant="overline" color="primary" sx={{ fontWeight: 800, letterSpacing: 1.5 }}>
        GUIDE LIBRARY
      </Typography>
      <Typography
        variant="h2"
        component="h1"
        sx={{
          mt: 1,
          fontSize: { xs: '2rem', sm: '2.8rem', md: '3.75rem' },
          lineHeight: 1.1,
          fontWeight: 900,
          background: 'linear-gradient(110deg, #F1F6F3 15%, #B7F7D4 70%, #A9B6FF 110%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          overflowWrap: 'anywhere',
        }}
      >
        STEP BY STEP COOKBOOK DOCUMENTATION
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 760, mt: 2, mb: 4, lineHeight: 1.8 }}>
        Browse practical infrastructure and security guides. The current guide text is sample content and can be replaced with your final procedures.
      </Typography>

      <TextField
        fullWidth
        label="Search guides"
        placeholder="Try CyberArk, Linux, or Cisco"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        sx={{ maxWidth: 680, mb: 4 }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon aria-hidden="true" />
              </InputAdornment>
            ),
          },
        }}
      />

      {filteredPages.length > 0 ? (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 3 }}>
          {filteredPages.map((page) => (
            <Card key={page.slug} sx={{ display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <MuiLink
                  component={RouterLink}
                  to={`/docs/${page.slug}`}
                  variant="h5"
                  color="text.primary"
                  underline="hover"
                  sx={{ fontWeight: 700 }}
                >
                  {page.title}
                </MuiLink>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.7 }}>
                  {page.summary}
                </Typography>
              </CardContent>
              <CardActions sx={{ px: 2, pb: 2 }}>
                <Button component={RouterLink} to={`/docs/${page.slug}`} endIcon={<ArrowForwardIcon />}>
                  Read guide
                </Button>
              </CardActions>
            </Card>
          ))}
        </Box>
      ) : (
        <Paper role="status" sx={{ p: 3, maxWidth: 680, backgroundColor: 'background.paper' }}>
          <Typography variant="h6" component="p" sx={{ mb: 0.5 }}>
            No guides found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try a different keyword or clear the search field.
          </Typography>
        </Paper>
      )}
    </DocumentationShell>
  );
}

function DocumentationPage({ page }) {
  const [readingProgress, setReadingProgress] = useState(0);
  const [copyFeedback, setCopyFeedback] = useState(null);
  const [attachments, setAttachments] = useState([]);
  const [uploadingSection, setUploadingSection] = useState(null);
  const attachmentUrls = React.useRef([]);

  useEffect(() => {
    let active = true;

    getPageAttachments(page.slug)
      .then((records) => {
        const loadedAttachments = records.map((record) => ({
          ...record,
          url: URL.createObjectURL(record.file),
        }));
        loadedAttachments.forEach((attachment) => attachmentUrls.current.push(attachment.url));
        if (active) {
          setAttachments(loadedAttachments);
        } else {
          loadedAttachments.forEach((attachment) => URL.revokeObjectURL(attachment.url));
        }
      })
      .catch((error) => {
        if (active) {
          setCopyFeedback({
            severity: 'error',
            message: `Could not load browser-saved files: ${error.message}`,
          });
        }
      });

    return () => {
      active = false;
      attachmentUrls.current.forEach((url) => URL.revokeObjectURL(url));
      attachmentUrls.current = [];
    };
  }, [page.slug]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
      setReadingProgress(Math.min(100, Math.max(0, Math.round(progress))));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [page.slug]);

  const copyCode = async (code) => {
    if (!navigator.clipboard?.writeText) {
      setCopyFeedback({ severity: 'error', message: 'Clipboard access is unavailable. Select the code and copy it manually.' });
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setCopyFeedback({ severity: 'success', message: 'Example copied to clipboard.' });
    } catch {
      setCopyFeedback({ severity: 'error', message: 'Could not copy the example. Select the code and copy it manually.' });
    }
  };

  const uploadFiles = async (sectionId, files) => {
    const selectedFiles = Array.from(files);
    if (selectedFiles.length === 0) return;

    setUploadingSection(sectionId);
    let savedCount = 0;
    try {
      for (const file of selectedFiles) {
        const attachment = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          pageSlug: page.slug,
          sectionId,
          name: file.name,
          type: file.type,
          size: file.size,
          file,
        };
        await saveAttachment(attachment);
        const savedAttachment = { ...attachment, url: URL.createObjectURL(file) };
        attachmentUrls.current.push(savedAttachment.url);
        setAttachments((current) => [...current, savedAttachment]);
        savedCount += 1;
      }
      setCopyFeedback({
        severity: 'success',
        message: `${savedCount} ${savedCount === 1 ? 'file' : 'files'} saved in this browser.`,
      });
    } catch (error) {
      setCopyFeedback({
        severity: 'error',
        message: `Could not save ${savedCount < selectedFiles.length ? 'all selected files' : 'the file'} in this browser: ${error.message}`,
      });
    } finally {
      setUploadingSection(null);
    }
  };

  const removeAttachment = async (attachment) => {
    try {
      await deleteAttachment(attachment.id);
      URL.revokeObjectURL(attachment.url);
      attachmentUrls.current = attachmentUrls.current.filter((url) => url !== attachment.url);
      setAttachments((current) => current.filter((item) => item.id !== attachment.id));
      setCopyFeedback({ severity: 'success', message: `${attachment.name} removed.` });
    } catch (error) {
      setCopyFeedback({
        severity: 'error',
        message: `Could not remove ${attachment.name}: ${error.message}`,
      });
    }
  };

  return (
    <>
      <LinearProgress
        variant="determinate"
        value={readingProgress}
        aria-label={`Reading progress: ${readingProgress}%`}
        sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1300, height: 3 }}
      />
      <DocumentationShell>
        <Breadcrumbs aria-label="Breadcrumb" sx={{ mb: 3 }}>
          <MuiLink component={RouterLink} to="/projects" color="text.secondary" underline="hover">
            Portfolio
          </MuiLink>
          <MuiLink component={RouterLink} to="/docs" color="text.secondary" underline="hover">
            Documentation
          </MuiLink>
          <Typography color="text.primary">{page.title}</Typography>
        </Breadcrumbs>

        <Typography variant="overline" color="primary" sx={{ fontWeight: 800, letterSpacing: 1.5 }}>
          SAMPLE STEP-BY-STEP GUIDE
        </Typography>
        <Typography
          variant="h2"
          component="h1"
          sx={{
            mt: 1,
            fontSize: { xs: '2.25rem', sm: '2.8rem', md: '3.75rem' },
            lineHeight: 1.1,
            fontWeight: 900,
            overflowWrap: 'anywhere',
          }}
        >
          {page.title}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 800, mt: 2, lineHeight: 1.8 }}>
          {page.summary} Replace these sample notes with your validated environment-specific instructions before publishing.
        </Typography>
        <Alert severity="info" sx={{ maxWidth: 800, mt: 2 }}>
          Attachments are stored only in this browser. They are not uploaded to the website or shared with other visitors.
        </Alert>
        <Button component={RouterLink} to="/docs" color="secondary" sx={{ mt: 2 }}>
          All documentation
        </Button>

        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 260px' },
          gridTemplateAreas: { xs: '"toc" "content"', md: '"content toc"' },
          gap: { xs: 3, md: 5 },
          alignItems: 'start',
          mt: 5,
        }}>
          <Card component="aside" sx={{ gridArea: 'toc', position: { md: 'sticky' }, top: { md: 24 } }}>
            <CardContent>
              <Typography variant="h6" component="h2" sx={{ mb: 1.5, fontWeight: 700 }}>
                On this page
              </Typography>
              <List dense disablePadding>
                {page.sections.map((section, index) => (
                  <ListItem key={section.id} disablePadding sx={{ mb: 0.5 }}>
                    <MuiLink href={`#${section.id}`} color="text.secondary" underline="hover" sx={{ py: 0.5 }}>
                      {index + 1}. {section.title}
                    </MuiLink>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          <Box component="article" sx={{ gridArea: 'content', minWidth: 0 }}>
            {page.sections.map((section, index) => (
              <Box
                component="section"
                id={section.id}
                key={section.id}
                sx={{ mb: 5, scrollMarginTop: '2rem' }}
              >
                <Typography variant="h4" component="h2" sx={{ mb: 1.5, fontWeight: 700 }}>
                  {index + 1}. {section.title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                  {section.body}
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <Button
                    component="label"
                    size="small"
                    variant="outlined"
                    startIcon={<AttachFileIcon />}
                    disabled={Boolean(uploadingSection)}
                  >
                    {uploadingSection === section.id ? 'Saving files…' : 'Add files'}
                    <input
                      hidden
                      type="file"
                      multiple
                      onChange={(event) => {
                        void uploadFiles(section.id, event.target.files);
                        event.target.value = '';
                      }}
                    />
                  </Button>
                  {attachments.filter((attachment) => attachment.sectionId === section.id).length > 0 && (
                    <List dense disablePadding aria-label={`${section.title} attachments`} sx={{ mt: 1 }}>
                      {attachments
                        .filter((attachment) => attachment.sectionId === section.id)
                        .map((attachment) => (
                          <ListItem
                            key={attachment.id}
                            disableGutters
                            secondaryAction={
                              <IconButton
                                edge="end"
                                aria-label={`Remove ${attachment.name}`}
                                onClick={() => void removeAttachment(attachment)}
                              >
                                <DeleteOutlineIcon />
                              </IconButton>
                            }
                          >
                            <MuiLink
                              component="a"
                              href={attachment.url}
                              download={attachment.name}
                              underline="hover"
                              sx={{ overflowWrap: 'anywhere', mr: 6 }}
                            >
                              {attachment.name}
                            </MuiLink>
                          </ListItem>
                        ))}
                    </List>
                  )}
                </Box>
                {section.code && (
                  <Paper
                    component="section"
                    aria-label={`${section.title} example`}
                    sx={{ mt: 2, p: { xs: 2, sm: 2.5 }, backgroundColor: '#0D1516', border: '1px solid rgba(183, 247, 212, 0.14)', borderRadius: 4 }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, mb: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        Sample command
                      </Typography>
                      <Button size="small" startIcon={<ContentCopyIcon />} onClick={() => copyCode(section.code)}>
                        Copy
                      </Button>
                    </Box>
                    <Box
                      component="pre"
                      sx={{
                        m: 0,
                        overflowX: 'auto',
                        color: 'text.primary',
                        fontFamily: 'ui-monospace, Consolas, monospace',
                        fontSize: '0.9rem',
                        lineHeight: 1.7,
                        whiteSpace: 'pre-wrap',
                        overflowWrap: 'anywhere',
                      }}
                    >
                      <code>{section.code}</code>
                    </Box>
                  </Paper>
                )}
              </Box>
            ))}
            <Button component={RouterLink} to="/docs" variant="outlined" color="secondary">
              Back to all guides
            </Button>
          </Box>
        </Box>
      </DocumentationShell>

      <Snackbar
        open={Boolean(copyFeedback)}
        autoHideDuration={4000}
        onClose={() => setCopyFeedback(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {copyFeedback && (
          <Alert severity={copyFeedback.severity} variant="filled" onClose={() => setCopyFeedback(null)}>
            {copyFeedback.message}
          </Alert>
        )}
      </Snackbar>
    </>
  );
}

function DocumentationShell({ children }) {
  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        width: '100%',
        px: { xs: 2, sm: 4, md: 6 },
        py: { xs: 4, sm: 6 },
        backgroundColor: 'background.default',
      }}
    >
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>{children}</Box>
    </Box>
  );
}

function DocumentationNotFound() {
  return (
    <DocumentationShell>
      <Breadcrumbs aria-label="Breadcrumb" sx={{ mb: 3 }}>
        <MuiLink component={RouterLink} to="/docs" color="text.secondary" underline="hover">
          Documentation
        </MuiLink>
        <Typography color="text.primary">Guide not found</Typography>
      </Breadcrumbs>
      <Typography variant="h3" component="h1" sx={{ mb: 2 }}>
        Guide not found
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        This guide may have moved, or the address may be incorrect.
      </Typography>
      <Button component={RouterLink} to="/docs" variant="contained">
        Browse all guides
      </Button>
    </DocumentationShell>
  );
}
