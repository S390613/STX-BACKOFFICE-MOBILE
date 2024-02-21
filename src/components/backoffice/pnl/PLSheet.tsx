import { ArrowBack, FormatListBulleted, GridView } from '@mui/icons-material';
import {
  Box,
  Breadcrumbs,
  Container,
  Divider,
  Drawer,
  DrawerProps,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { TextElement } from 'components/TextElement';
import { NoData } from 'components/states/NoData';
import React from 'react';
import { PLReportGrouped } from 'types/portfolio';
import { N } from 'utils/number';
import { BackofficeTabs } from '../BackofficeTabs';
import { TransactionCard } from './TransactionCard';

type Props = { report: PLReportGrouped };

export const PLSheet = ({ report, onClose, ...rest }: DrawerProps & Props) => {
  const [selectedView, setSelectedView] = React.useState<'grid' | 'list'>(
    'list'
  );

  const totalValues = report.Transactions.reduce((acc, curr) => {
    acc.SGain += curr.SGain;
    acc.LGain += curr.LGain;
    acc.STTPaid += curr.STTPaid;
    acc.Unrealise += curr.Unrealise;
    acc.Days += curr.Days;
    acc.Specilative += curr.Specilative;
    return acc;
  }, { SGain: 0, LGain: 0, STTPaid: 0, Unrealise: 0, Days: 0, Specilative: 0 });

  return (
    <Drawer
      {...rest}
      anchor='right'
      onClose={onClose}
      PaperProps={{
        sx: {
          transition: { md: 'none !important' },
          maxWidth: { md: 'unset' },
          bgcolor: 'background.default',
          width: '100%',
        },
      }}
    >
      <BackofficeTabs sx={{ display: { xs: 'none', md: 'block' } }} />
      <Box
        sx={{
          borderBottom: '1px solid',
          borderColor: 'divider',
          display: { xs: 'none', md: 'block' },
          py: 1,
        }}
      >
        <Container>
          <Breadcrumbs>
            <Typography
              color='text.primary'
              sx={{ cursor: 'pointer' }}
              onClick={(e) => onClose?.(e, 'backdropClick')}
            >
              P/L Report
            </Typography>
            <Typography>{report.Name}</Typography>
          </Breadcrumbs>
        </Container>
      </Box>
      <Container>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            pt: 2,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <IconButton
              onClick={(e) => onClose?.(e, 'backdropClick')}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              <ArrowBack />
            </IconButton>
            <Typography variant='h2'>{report.Name}</Typography>
          </Box>
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: 1,
              my: 2,
            }}
          >
            <IconButton
              sx={{
                p: 1,
                borderRadius: '4px',
                ...(selectedView === 'grid' && {
                  color: 'text.primary',
                  backgroundColor: 'background.light',
                }),
              }}
              onClick={() => setSelectedView('grid')}
            >
              <GridView />
            </IconButton>
            <IconButton
              sx={{
                p: 1,
                borderRadius: '4px',
                ...(selectedView === 'list' && {
                  color: 'text.primary',
                  backgroundColor: 'background.light',
                }),
              }}
              onClick={() => setSelectedView('list')}
            >
              <FormatListBulleted />
            </IconButton>
          </Box>
        </Box>
        <Stack gap={2} mt={3}>
          <Paper sx={{ p: { xs: 1.5, md: 2.5 } }}>
            <Stack gap={1.5} mt={{ xs: 1, md: 0 }}>
              <Stack
                sx={{
                  display: 'flex',
                  alignItems: { xs: 'center', md: 'flex-start' },
                  gap: 1,
                }}
              >
                <Typography variant='subtitle1' color='text.secondary'>
                  Total Gain | Loss
                </Typography>
                <Typography
                  variant='h2'
                  color={
                    report.SLGain > 0
                      ? 'success.main'
                      : report.SLGain < 0
                        ? 'error.main'
                        : 'text.primary'
                  }
                >
                  {N(report.SLGain).format()}
                </Typography>
              </Stack>
              <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 8 }}>
                <TextElement label='STCG' value={totalValues.SGain} isCurrency />
                <TextElement label='LTCG' value={totalValues.LGain} isCurrency />
                <TextElement label='STT' value={totalValues.STTPaid} isCurrency />
                <TextElement
                  label='Unrealised'
                  value={totalValues.Unrealise}
                  isCurrency
                />
                <TextElement
                  label='Intraday P/L'
                  value={totalValues.Specilative}
                  isCurrency
                />
              </Box>
              <Stack gap={1.5} sx={{ display: { xs: 'flex', md: 'none' } }}>
              <TextElement
                  label='STCG'
                  value={totalValues.SGain}
                  isCurrency
                  direction='row'
                />
                <Divider />
                <TextElement
                  label='LTCG'
                  value={totalValues.LGain}
                  isCurrency
                  direction='row'
                />
                <Divider />
                <TextElement
                  label='STT'
                  value={totalValues.STTPaid}
                  isCurrency
                  direction='row'
                />
                <Divider />
                <TextElement
                  label='Unrealised'
                  value={totalValues.Unrealise}
                  isCurrency
                  direction='row'
                />
                <Divider />
                <TextElement
                  label='Intraday P/L'
                  value={totalValues.Specilative}
                  isCurrency
                  direction='row'
                />
              </Stack>
            </Stack>
          </Paper>
          <Typography my={2} variant='h6'>
            Transaction Details
          </Typography>
          {report.Transactions.length === 0 ? (
            <NoData />
          ) : (
            <Stack direction='row' flexWrap='wrap' gap={2}>
              {report.Transactions.map((trxn, i) => (
                <TransactionCard
                  key={i}
                  detail={trxn}
                  fullWidth={selectedView === 'list'}
                />
              ))}
            </Stack>
          )}
        </Stack>
      </Container>
    </Drawer>
  );
};
