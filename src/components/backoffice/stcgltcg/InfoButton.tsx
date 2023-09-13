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
          You are advised to consult your own financial advisor/consultant with
          respect to the specific tax implications arising out of transactions.
        </ListItem>
        <ListItem>
          Only transactions done with SMC will be considered here; any external
          transactions will not be considered.
        </ListItem>
        <ListItem>
          Avg. Price is inclusive of brokerage, taxes, and other charges.
        </ListItem>
        <ListItem>
          Opening balance of stocks is as on 31-March-2013 old holdings.
        </ListItem>
        <ListItem>
          All transaction in DP are considered at the closing price of the same
          date.
        </ListItem>
        <ListItem>
          Transfer-out cases will be treated as SELL transactions with net rate
          as the closing price on transfer-out date.
        </ListItem>
        <ListItem>
          Transfer-in cases will be treated as BUY transactions with net rate as
          the closing price on transfer-in date.
        </ListItem>
        <ListItem>
          The Tax Report module follows the FIFO (First In First Out) method to
          calculate Long Term and Short Term Capital Gains.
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
