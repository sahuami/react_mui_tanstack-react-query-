import { useState } from 'react';
import {
 AppBar,
 Toolbar,
 Typography,
 IconButton,
 Drawer,
 List,
 ListItem,
 ListItemIcon,
 ListItemText,
 Container,
 Box,
 Tabs,
 Tab,
 Breadcrumbs,
 Link,
 Grid,
 Card,
 CardContent,
 Avatar,
 AvatarGroup,
 Chip,
 Accordion,
 AccordionSummary,
 AccordionDetails,
 Divider,
 Rating,
 Badge,
 Tooltip,
 CircularProgress,
 Pagination,
 SpeedDial,
 SpeedDialAction,
 SpeedDialIcon,
 Alert,
 Snackbar,
 Dialog,
 DialogTitle,
 DialogContent,
 DialogActions,
 Button,
 Stepper,
 Step,
 StepLabel,
 Stack,
 Paper,
} from '@mui/material';
import {
 Menu as MenuIcon,
 Dashboard as DashboardIcon,
 People as PeopleIcon,
 Settings as SettingsIcon,
 Notifications as NotificationsIcon,
 Mail as MailIcon,
 Home as HomeIcon,
 NavigateNext as NavigateNextIcon,
 ExpandMore as ExpandMoreIcon,
 FileCopy as FileCopyIcon,
 Save as SaveIcon,
 Print as PrintIcon,
 Share as ShareIcon,
 Refresh as RefreshIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import FormsShowcase from './components/FormsShowcase';

// Styled Paper component
import { styled } from '@mui/material/styles';

const StyledPaper = styled(Paper)(({ theme }) => ({
 padding: theme.spacing(3),
 borderRadius: theme.spacing(2),
 background: `linear-gradient(135deg, ${theme.palette.primary.main}15 0%, ${theme.palette.secondary.main}15 100%)`,
 border: `1px solid ${theme.palette.divider}`,
}));

interface TabPanelProps {
 children?: React.ReactNode;
 index: number;
 value: number;
}

function TabPanel(props: TabPanelProps) {
 const { children, value, index, ...other } = props;
 return (
  <div role="tabpanel" hidden={value !== index} {...other}>
   {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
  </div>
 );
}

// Fetch users from API
const fetchUsers = async () => {
 const response = await fetch('https://jsonplaceholder.typicode.com/users');
 if (!response.ok) throw new Error('Failed to fetch users');
 return response.json();
};

function App() {
 const [drawerOpen, setDrawerOpen] = useState(false);
 const [tabValue, setTabValue] = useState(0);
 const [snackbarOpen, setSnackbarOpen] = useState(false);
 const [dialogOpen, setDialogOpen] = useState(false);
 const [selectedUser, setSelectedUser] = useState<any>(null);

 // TanStack Query for data fetching
 const { data: users, isLoading, refetch } = useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
  staleTime: 5 * 60 * 1000, // 5 minutes
 });

 const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
  setTabValue(newValue);
 };

 const handleUserClick = (user: any) => {
  setSelectedUser(user);
  setDialogOpen(true);
 };

 const handleSpeedDialAction = (action: string) => {
  setSnackbarOpen(true);
  console.log(`Action: ${action}`);
 };

 const steps = ['Select Campaign', 'Create Ad Group', 'Create Ad'];

 return (
  <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
   {/* AppBar */}
   <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
    <Toolbar>
     <IconButton
      color="inherit"
      edge="start"
      onClick={() => setDrawerOpen(!drawerOpen)}
      sx={{ mr: 2 }}
     >
      <MenuIcon />
     </IconButton>
     <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
      MUI + TanStack Dashboard
     </Typography>
     <Tooltip title="Refresh Data">
      <IconButton color="inherit" onClick={() => refetch()}>
       <RefreshIcon />
      </IconButton>
     </Tooltip>
     <Tooltip title="Notifications">
      <IconButton color="inherit">
       <Badge badgeContent={4} color="error">
        <NotificationsIcon />
       </Badge>
      </IconButton>
     </Tooltip>
     <Tooltip title="Messages">
      <IconButton color="inherit">
       <Badge badgeContent={2} color="secondary">
        <MailIcon />
       </Badge>
      </IconButton>
     </Tooltip>
    </Toolbar>
   </AppBar>

   {/* Drawer */}
   <Drawer
    variant="temporary"
    open={drawerOpen}
    onClose={() => setDrawerOpen(false)}
    sx={{
     width: 240,
     flexShrink: 0,
     '& .MuiDrawer-paper': {
      width: 240,
      boxSizing: 'border-box',
     },
    }}
   >
    <Toolbar />
    <Box sx={{ overflow: 'auto' }}>
     <List>
      <ListItem button>
       <ListItemIcon>
        <DashboardIcon />
       </ListItemIcon>
       <ListItemText primary="Dashboard" />
      </ListItem>
      <ListItem button>
       <ListItemIcon>
        <PeopleIcon />
       </ListItemIcon>
       <ListItemText primary="Users" />
      </ListItem>
      <ListItem button>
       <ListItemIcon>
        <SettingsIcon />
       </ListItemIcon>
       <ListItemText primary="Settings" />
      </ListItem>
     </List>
    </Box>
   </Drawer>

   {/* Main Content */}
   <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
    <Toolbar />

    {/* Breadcrumbs */}
    <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 3 }}>
     <Link underline="hover" color="inherit" href="/" sx={{ display: 'flex', alignItems: 'center' }}>
      <HomeIcon sx={{ mr: 0.5 }} fontSize="small" />
      Home
     </Link>
     <Typography color="text.primary">Dashboard</Typography>
    </Breadcrumbs>

    <Container maxWidth="xl">
     {/* Welcome Section */}
     <StyledPaper elevation={0} sx={{ mb: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
       Welcome to MUI Dashboard 🚀
      </Typography>
      <Typography variant="body1" color="text.secondary">
       A comprehensive showcase of 30+ Material UI components with TanStack Query integration.
      </Typography>
     </StyledPaper>

     {/* Stats Cards */}
     <Grid container spacing={3} sx={{ mb: 4 }}>
      {[
       { title: 'Total Users', value: users?.length || 0, color: 'primary.main' },
       { title: 'Active Sessions', value: '1,234', color: 'success.main' },
       { title: 'Revenue', value: '$45,678', color: 'warning.main' },
       { title: 'Growth', value: '+23%', color: 'error.main' },
      ].map((stat, index) => (
       <Grid item xs={12} sm={6} md={3} key={index}>
        <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
         <CardContent>
          <Typography variant="body2" color="text.secondary" gutterBottom>
           {stat.title}
          </Typography>
          <Typography variant="h4" fontWeight={700} sx={{ color: stat.color }}>
           {stat.value}
          </Typography>
         </CardContent>
        </Card>
       </Grid>
      ))}
     </Grid>

     {/* Tabs Section */}
     <Paper sx={{ borderRadius: 3, mb: 4 }} elevation={2}>
      <Tabs
       value={tabValue}
       onChange={handleTabChange}
       variant="fullWidth"
       sx={{ borderBottom: 1, borderColor: 'divider' }}
      >
       <Tab icon={<PeopleIcon />} label="Users" iconPosition="start" />
       <Tab icon={<DashboardIcon />} label="Forms" iconPosition="start" />
       <Tab icon={<SettingsIcon />} label="Components" iconPosition="start" />
      </Tabs>

      {/* Tab Panel 1: Users */}
      <TabPanel value={tabValue} index={0}>
       <Box sx={{ p: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
         <Typography variant="h6" fontWeight={600}>
          User Directory
         </Typography>
         <AvatarGroup max={4}>
          {users?.slice(0, 5).map((user: any) => (
           <Avatar key={user.id} alt={user.name}>
            {user.name[0]}
           </Avatar>
          ))}
         </AvatarGroup>
        </Stack>

        {isLoading ? (
         <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
         </Box>
        ) : (
         <>
          <Grid container spacing={2}>
           {users?.slice(0, 6).map((user: any) => (
            <Grid item xs={12} sm={6} md={4} key={user.id}>
             <Card
              sx={{
               borderRadius: 2,
               cursor: 'pointer',
               transition: 'all 0.3s',
               '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 4,
               },
              }}
              onClick={() => handleUserClick(user)}
             >
              <CardContent>
               <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
                 {user.name[0]}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                 <Typography variant="subtitle1" fontWeight={600}>
                  {user.name}
                 </Typography>
                 <Typography variant="body2" color="text.secondary" noWrap>
                  {user.email}
                 </Typography>
                </Box>
               </Stack>
               <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <Chip label="Verified" size="small" color="success" />
                <Chip label="Active" size="small" color="primary" />
               </Stack>
              </CardContent>
             </Card>
            </Grid>
           ))}
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
           <Pagination count={3} color="primary" />
          </Box>
         </>
        )}
       </Box>
      </TabPanel>

      {/* Tab Panel 2: Forms */}
      <TabPanel value={tabValue} index={1}>
       <FormsShowcase />
      </TabPanel>

      {/* Tab Panel 3: Components */}
      <TabPanel value={tabValue} index={2}>
       <Stack spacing={4} sx={{ p: 2 }}>
        {/* Stepper */}
        <Box>
         <Typography variant="h6" fontWeight={600} gutterBottom>
          Stepper Component
         </Typography>
         <Stepper activeStep={1} alternativeLabel>
          {steps.map((label) => (
           <Step key={label}>
            <StepLabel>{label}</StepLabel>
           </Step>
          ))}
         </Stepper>
        </Box>

        <Divider />

        {/* Rating */}
        <Box>
         <Typography variant="h6" fontWeight={600} gutterBottom>
          Rating Component
         </Typography>
         <Stack direction="row" spacing={2} alignItems="center">
          <Typography>Rate our service:</Typography>
          <Rating defaultValue={4} size="large" />
         </Stack>
        </Box>

        <Divider />

        {/* Accordion */}
        <Box>
         <Typography variant="h6" fontWeight={600} gutterBottom>
          FAQ Accordion
         </Typography>
         {['What is MUI?', 'How to use TanStack Query?', 'Best practices?'].map((question, index) => (
          <Accordion key={index}>
           <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography fontWeight={500}>{question}</Typography>
           </AccordionSummary>
           <AccordionDetails>
            <Typography color="text.secondary">
             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex,
             sit amet blandit leo lobortis eget.
            </Typography>
           </AccordionDetails>
          </Accordion>
         ))}
        </Box>
       </Stack>
      </TabPanel>
     </Paper>
    </Container>
   </Box>

   {/* User Detail Dialog */}
   <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
    <DialogTitle>
     <Typography variant="h6" fontWeight={600}>
      User Details
     </Typography>
    </DialogTitle>
    <DialogContent dividers>
     {selectedUser && (
      <Stack spacing={2}>
       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar sx={{ bgcolor: 'primary.main', width: 64, height: 64 }}>
         {selectedUser.name[0]}
        </Avatar>
        <Box>
         <Typography variant="h6">{selectedUser.name}</Typography>
         <Typography variant="body2" color="text.secondary">
          @{selectedUser.username}
         </Typography>
        </Box>
       </Box>
       <Divider />
       <Box>
        <Typography variant="subtitle2" color="text.secondary">
         Email
        </Typography>
        <Typography>{selectedUser.email}</Typography>
       </Box>
       <Box>
        <Typography variant="subtitle2" color="text.secondary">
         Phone
        </Typography>
        <Typography>{selectedUser.phone}</Typography>
       </Box>
       <Box>
        <Typography variant="subtitle2" color="text.secondary">
         Website
        </Typography>
        <Typography>{selectedUser.website}</Typography>
       </Box>
       <Box>
        <Typography variant="subtitle2" color="text.secondary">
         Company
        </Typography>
        <Typography>{selectedUser.company?.name}</Typography>
       </Box>
      </Stack>
     )}
    </DialogContent>
    <DialogActions>
     <Button onClick={() => setDialogOpen(false)}>Close</Button>
     <Button variant="contained" onClick={() => setDialogOpen(false)}>
      Contact User
     </Button>
    </DialogActions>
   </Dialog>

   {/* Snackbar */}
   <Snackbar
    open={snackbarOpen}
    autoHideDuration={3000}
    onClose={() => setSnackbarOpen(false)}
    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
   >
    <Alert onClose={() => setSnackbarOpen(false)} severity="success" variant="filled">
     Action completed successfully!
    </Alert>
   </Snackbar>

   {/* SpeedDial */}
   <SpeedDial
    ariaLabel="SpeedDial"
    sx={{ position: 'fixed', bottom: 16, right: 16 }}
    icon={<SpeedDialIcon />}
   >
    <SpeedDialAction
     icon={<FileCopyIcon />}
     tooltipTitle="Copy"
     onClick={() => handleSpeedDialAction('Copy')}
    />
    <SpeedDialAction
     icon={<SaveIcon />}
     tooltipTitle="Save"
     onClick={() => handleSpeedDialAction('Save')}
    />
    <SpeedDialAction
     icon={<PrintIcon />}
     tooltipTitle="Print"
     onClick={() => handleSpeedDialAction('Print')}
    />
    <SpeedDialAction
     icon={<ShareIcon />}
     tooltipTitle="Share"
     onClick={() => handleSpeedDialAction('Share')}
    />
   </SpeedDial>
  </Box>
 );
}

export default App;
