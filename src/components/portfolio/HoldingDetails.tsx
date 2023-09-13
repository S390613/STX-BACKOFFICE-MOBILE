import { ArrowBack } from '@mui/icons-material';
import {
  Box,
  Breadcrumbs,
  Container,
  Dialog,
  Drawer,
  DrawerProps,
  Fab,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { TextElement } from 'components/TextElement';
import { Error } from 'components/states/Error';
import { Loading } from 'components/states/Loading';
import { NoData } from 'components/states/NoData';
import React from 'react';
import { portfolioService } from 'services/portfolio';
import { ActionType, Holding } from 'types/portfolio';
import { N } from 'utils/number';
import { getDialogProps, getDrawerProps } from 'utils/responsive';
import { AddTransaction } from './AddTransaction';
import { PortfolioTabs } from './PortfolioTabs';
import { TransactionCard } from './TransactionCard';

type Props = { holding: Holding; close: () => void };

export const HoldingDetail = ({
  open = false,
  onClose,
  holding,
  close,
  ...rest
}: DrawerProps & Props) => {
  const [addOpen, setAddOpen] = React.useState<boolean>(false);
  const { data, isLoading, isError } =
    portfolioService.useScripWiseTransactionQuery(
      {
        ScripCode: holding.Secu,
      },
      { skip: !holding.Secu || !open }
    );

  const content = (
    <>
      <Stack gap={2} pb={7}>
        <Typography variant='h5'>{holding.Name}</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Stack gap={0.5}>
            <Typography variant='h2'>
              {N(holding.MKTRate).format()}{' '}
              <Typography
                component='span'
                color={
                  holding.DayPerChange > 0
                    ? 'success.main'
                    : holding.DayPerChange < 0
                    ? 'error.main'
                    : 'text.primary'
                }
              >
                ({N(holding.Gain).div(holding.Holding).format(true)})
              </Typography>
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Typography variant='body2' component='span'>
                {holding.Holding} x{' '}
              </Typography>
              <Typography
                variant='body2'
                component='span'
                color='text.secondary'
              >
                Avg Price :{' '}
              </Typography>
              <Typography variant='body2' component='span'>
                {N(holding.AVGRate).format()}
              </Typography>
            </Box>
          </Stack>
          <Box sx={{ display: { xs: 'block', md: 'none' } }}>
            <TextElement
              value={holding.HoldVal}
              label='Invested Amt.'
              align='right'
              isCurrency
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextElement
            value={holding.HoldVal}
            label='Invested Amt.'
            isCurrency
            display={{ xs: 'none', md: 'block' }}
          />
          <TextElement
            label={"Day's P&L"}
            value={holding.Gain}
            color={
              holding.Gain > 0
                ? 'success.main'
                : holding.Gain < 0
                ? 'error.main'
                : 'text.primary'
            }
            isCurrency
            bracketValue={`(${holding.DayPerChange}%)`}
            flex={{ xs: 1 / 2, md: 'unset' }}
          />
          <TextElement
            label={'Overall P&L'}
            value={holding.PL}
            color={
              holding.PL > 0
                ? 'success.main'
                : holding.PL < 0
                ? 'error.main'
                : 'text.primary'
            }
            isCurrency
            bracketValue={`(${holding.OverAllperchange}%)`}
            flex={{ xs: 1 / 2, md: 'unset' }}
            align={{ xs: 'right', md: 'left' }}
          />
        </Box>
        <Typography variant='subtitle1' mt={3}>
          Transaction Details
        </Typography>
        <Stack gap={2} direction='row' flexWrap='wrap'>
          {isLoading ? (
            <Loading />
          ) : isError ? (
            <Error />
          ) : data?.data?.length === 0 ? (
            <NoData />
          ) : (
            data?.data?.map((detail, index) => (
              <TransactionCard
                key={`${detail.Rowid}.${index}`}
                detail={detail}
                holding={holding}
              />
            ))
          )}
        </Stack>
      </Stack>
      <Fab
        color='primary'
        onClick={() => setAddOpen(true)}
        sx={{
          position: 'fixed',
          whiteSpace: 'nowrap',
          width: 'auto',
          bottom: 16,
          right: 16,
          height: 40,
          borderRadius: 24,
          fontSize: 12,
          px: 2,
          boxShadow: 1,
        }}
      >
        + Add Trxn
      </Fab>
      <AddTransaction
        open={addOpen}
        onClose={() => setAddOpen(false)}
        action={ActionType.Add}
        defaultSymbol={holding.ISIN}
      />
    </>
  );

  return (
    <>
      <Drawer
        anchor='right'
        open={open}
        onClose={onClose}
        PaperProps={{ sx: { p: 2, width: '100%' } }}
        {...rest}
        {...getDrawerProps()}
      >
        <Box sx={{ mb: 2 }}>
          <IconButton onClick={(e) => onClose?.(e, 'backdropClick')}>
            <ArrowBack />
          </IconButton>
        </Box>
        {content}
      </Drawer>
      <Dialog
        open={open}
        fullScreen
        {...getDialogProps()}
        PaperProps={{ sx: { bgcolor: 'background.default' } }}
      >
        <PortfolioTabs />
        <Box sx={{ borderBottom: '1px solid', borderColor: 'divider', py: 1 }}>
          <Container>
            <Breadcrumbs>
              <Typography
                color='text.primary'
                sx={{ cursor: 'pointer' }}
                onClick={(e) => {
                  onClose?.(e, 'backdropClick');
                  close();
                }}
              >
                Portfolio
              </Typography>
              <Typography>{holding.Name}</Typography>
            </Breadcrumbs>
          </Container>
        </Box>
        <Container sx={{ my: 2 }}>{content}</Container>
      </Dialog>
    </>
  );
};
