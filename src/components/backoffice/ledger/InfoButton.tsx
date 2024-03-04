import { Info } from '@mui/icons-material';
import {
  Box,
  Drawer,
  Grow,
  IconButton,
  List,
  ListItem,
  Paper,
  Popper,
  Typography,
} from '@mui/material';
import React from 'react';
import { getDrawerProps } from 'utils/responsive';

export const InfoButton = () => {
  const [open, setOpen] = React.useState<boolean>(false);
  const el = React.useRef<HTMLButtonElement | null>(null);

  const content = (
    <>
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <Info color='warning' />
        <Typography variant='h2'>Important</Typography>
      </Box>
      <List sx={{ mt: 1 }}>
        <ListItem>
          Direct downloads are available for reports covering up to a 2-month period without requiring email submission.
        </ListItem>
        <ListItem>
          To download reports for periods exceeding 2 months, an email must be provided for report delivery.
        </ListItem>
      </List>
    </>
  );

  return (
    <>
      <IconButton
        sx={{ p: 1, color: 'primary.main' }}
        ref={el}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={() => setOpen(true)}
      >
        <Info fontSize='small' />
      </IconButton>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        anchor='bottom'
        {...getDrawerProps()}
        PaperProps={{ sx: { p: 2 } }}
      >
        {content}
      </Drawer>
      <Popper
        anchorEl={el.current}
        open={open}
        disablePortal
        placement='bottom-end'
        sx={{
          display: { xs: 'none', md: 'block' },
          zIndex: 'tooltip',
        }}
      >
        <Grow in={open}>
          <Paper sx={{ p: 2, maxWidth: 400 }}>{content}</Paper>
        </Grow>
      </Popper>
    </>
  );
};
