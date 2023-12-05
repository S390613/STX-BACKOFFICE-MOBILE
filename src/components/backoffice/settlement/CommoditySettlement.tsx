import { ArrowBack } from '@mui/icons-material';
import {
  Box,
  Breadcrumbs,
  Container,
  Dialog,
  Drawer,
  DrawerProps,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { Error } from 'components/states/Error';
import { Loading } from 'components/states/Loading';
import { NoData } from 'components/states/NoData';
import { backofficeService } from 'services/backoffice';
import { useSelector } from 'store';
import { Exchange } from 'types/common';
import { makeCommon } from 'utils/request';
import { getDialogProps, getDrawerProps } from 'utils/responsive';
import { BackofficeTabs } from '../BackofficeTabs';
import { CommodityCard } from './CommodityCard';

type Props = { exchange: Exchange; settlement: string; bill?: string };

export const CommoditySettlement = ({
  settlement,
  bill,
  exchange,
  open = false,
  onClose,
  ...rest
}: DrawerProps & Props) => {
  const { party } = useSelector((state) => state.auth);
  const { data, isLoading, isError } =
    backofficeService.useSettlementCommodityQuery(
      { 
        party, 
        seg: exchange, 
        billNo: bill || "",
        setCode: "", 
      },
      { skip: !settlement || !open || !party }
    );

  const content = (
    <>
      <Typography variant='h2'>
        Settlement no -{' '}
        <Typography component='span' variant='h2' color='primary.main'>
          {settlement}
        </Typography>
      </Typography>
      <Stack my={2} gap={1.5} direction='row' flexWrap='wrap'>
        {isLoading ? (
          <Loading />
        ) : isError ? (
          <Error />
        ) : data?.data?.length === 0 ? (
          <NoData />
        ) : (
          data?.data?.map((detail: any) => (
            <CommodityCard key={detail.id} detail={detail} />
          ))
        )}
      </Stack>
    </>
  );

  return (
    <>
      <Drawer
        anchor='right'
        open={open}
        onClose={onClose}
        PaperProps={{
          sx: { width: '100%', p: 2, bgcolor: 'background.default' },
        }}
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
        fullScreen
        open={open}
        PaperProps={{ sx: { bgcolor: 'background.default' } }}
        {...getDialogProps()}
      >
        <BackofficeTabs />
        <Box sx={{ borderBottom: '1px solid', borderColor: 'divider', py: 1 }}>
          <Container>
            <Breadcrumbs>
              <Typography
                color='text.primary'
                sx={{ cursor: 'pointer' }}
                onClick={(e) => onClose?.(e, 'backdropClick')}
              >
                Transactions
              </Typography>
              <Typography>{settlement}</Typography>
            </Breadcrumbs>
          </Container>
        </Box>
        <Container sx={{ my: 2 }}>{content}</Container>
      </Dialog>
    </>
  );
};
