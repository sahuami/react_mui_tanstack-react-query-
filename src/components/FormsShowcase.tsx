import {
 Box,
 TextField,
 Button,
 Typography,
 FormControl,
 InputLabel,
 Select,
 MenuItem,
 Checkbox,
 FormControlLabel,
 RadioGroup,
 Radio,
 FormLabel,
 Switch,
 Slider,
 Stack,
 Paper,
 Autocomplete
} from '@mui/material';
import { useState } from 'react';

const FormsShowcase = () => {
 const [sliderVal, setSliderVal] = useState<number>(30);

 const options = ['React', 'Vue', 'Svelte', 'Angular', 'Next.js'];

 return (
  <Paper sx={{ p: 4, borderRadius: 4 }} elevation={0}>
   <Typography variant="h5" fontWeight={700} gutterBottom>
    Input Showcase
   </Typography>
   <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
    Demonstrating common MUI form elements and controls.
   </Typography>

   <Stack spacing={4}>
    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
     <TextField label="Full Name" variant="outlined" placeholder="John Doe" sx={{ flex: 1, minWidth: 200 }} />
     <TextField label="Email" type="email" variant="filled" sx={{ flex: 1, minWidth: 200 }} />
    </Box>

    <FormControl fullWidth>
     <InputLabel>Experience Level</InputLabel>
     <Select label="Experience Level" defaultValue="junior">
      <MenuItem value="junior">Junior Developer</MenuItem>
      <MenuItem value="mid">Mid-level Developer</MenuItem>
      <MenuItem value="senior">Senior Developer</MenuItem>
     </Select>
    </FormControl>

    <Autocomplete
     options={options}
     renderInput={(params) => <TextField {...params} label="Primary Framework" />}
    />

    <Box>
     <FormLabel component="legend">Project Type</FormLabel>
     <RadioGroup row defaultValue="personal">
      <FormControlLabel value="personal" control={<Radio />} label="Personal" />
      <FormControlLabel value="commercial" control={<Radio />} label="Commercial" />
      <FormControlLabel value="open-source" control={<Radio />} label="Open Source" />
     </RadioGroup>
    </Box>

    <Box sx={{ display: 'flex', gap: 4, alignItems: 'center' }}>
     <FormControlLabel control={<Checkbox defaultChecked />} label="Email Updates" />
     <FormControlLabel control={<Switch defaultChecked />} label="Public Profile" />
    </Box>

    <Box>
     <Typography gutterBottom>Performance Slider ({sliderVal}%)</Typography>
     <Slider
      value={sliderVal}
      onChange={(_, val) => setSliderVal(val as number)}
      valueLabelDisplay="auto"
     />
    </Box>

    <Button variant="contained" size="large" fullWidth sx={{ py: 1.5 }}>
     Save Configuration
    </Button>
   </Stack>
  </Paper>
 );
};

export default FormsShowcase;
