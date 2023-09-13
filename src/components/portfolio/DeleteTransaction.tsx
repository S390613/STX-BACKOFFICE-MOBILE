import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogProps,
  Stack,
  Typography,
} from '@mui/material';
import { toast } from 'react-hot-toast';
import { portfolioService } from 'services/portfolio';
import { Delete } from 'svgs/Delete';
import { ActionType } from 'types/portfolio';
import { handleError } from 'utils/error';

type Props = { rowid: string };

export const DeleteTransaction = ({
  open,
  onClose,
  rowid,
  ...rest
}: DialogProps & Props) => {
  const [deleteTransaction, { isLoading }] =
    portfolioService.useDeleteTransactionMutation();

  const handleDelete = async () => {
    try {
      await deleteTransaction({ Action: ActionType.Delete, rowid });
      toast.success('Transaction deleted successfully!');
      onClose?.({}, 'backdropClick');
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      {...rest}
      PaperProps={{ sx: { p: { xs: 2, md: 3 }, pt: 4, m: 2 } }}
    >
      <Stack alignItems='center' gap={4}>
        <Delete />
        <Typography variant='h5' align='center'>
          Are you sure you want to delete this transaction?
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, color: 'divider', width: '100%' }}>
          <Button
            fullWidth
            variant='contained'
            sx={{
              color: 'text.primary',
              bgcolor: 'divider',
              fontWeight: 400,
              '&:hover': { color: 'text.primary', bgcolor: 'divider' },
            }}
            onClick={(e) => onClose?.(e, 'backdropClick')}
          >
            Not Yet
          </Button>
          <Button
            fullWidth
            variant='contained'
            color='error'
            onClick={handleDelete}
            disabled={isLoading}
          >
            {isLoading ? <CircularProgress /> : 'Delete'}
          </Button>
        </Box>
      </Stack>
    </Dialog>
  );
};
