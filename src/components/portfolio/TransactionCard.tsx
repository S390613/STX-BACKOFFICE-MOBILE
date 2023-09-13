import { Delete, Edit } from '@mui/icons-material';
import { Box, Button, Card, Chip, Stack, Typography } from '@mui/material';
import { TextElement } from 'components/TextElement';
import { parse } from 'date-fns';
import React from 'react';
import { ActionType, Holding, ScripWiseTransaction } from 'types/portfolio';
import { makeString } from 'utils/date';
import { getCardProps } from 'utils/responsive';
import { AddTransaction } from './AddTransaction';
import { DeleteTransaction } from './DeleteTransaction';

type Props = { detail: ScripWiseTransaction; holding: Holding };

export const TransactionCard = ({ detail, holding }: Props) => {
  const [editOpen, setEditOpen] = React.useState<boolean>(false);
  const [deleteOpen, setDeleteOpen] = React.useState<boolean>(false);

  return (
    <Card
      {...getCardProps({ bgcolor: 'background.secondary', cursor: 'default' })}
    >
      <Typography variant='h6'>
        <Typography
          component='span'
          variant='h6'
          color={detail.Type === 'Buy' ? 'success.main' : 'error.main'}
        >
          {detail.Type?.toUpperCase()}{' '}
        </Typography>
        {detail.TrDate} <Chip label={detail.TxnType} />
      </Typography>
      <Stack gap={0.5} my={1}>
        <TextElement
          label='Price'
          value={detail.AvgRate}
          isCurrency
          direction='row'
        />
        <TextElement label='Shares' value={detail.Qty} direction='row' />
        <TextElement
          label='Total'
          value={detail.Value}
          isCurrency
          direction='row'
        />
      </Stack>
      {detail.TxnType === 'MAN' && (
        <>
          <Box sx={{ display: 'flex', justifyContent: 'end' }}>
            <Button
              color='primary'
              onClick={() => setEditOpen(true)}
              startIcon={<Edit />}
            >
              Edit
            </Button>
            <Button
              color='error'
              onClick={() => setDeleteOpen(true)}
              startIcon={<Delete />}
            >
              Delete
            </Button>
          </Box>
          <DeleteTransaction
            open={deleteOpen}
            onClose={() => setDeleteOpen(false)}
            rowid={detail.Rowid}
          />
          <AddTransaction
            open={editOpen}
            onClose={() => setEditOpen(false)}
            action={ActionType.Update}
            defaultSymbol={holding.ISIN}
            detail={{
              Rate: +detail.AvgRate,
              BuySell: detail.Type === 'Buy' ? 'B' : 'S',
              Qty: +detail.Qty,
              TrDate: makeString(
                parse(detail.TrDate, 'dd-MMM-yyyy', new Date())
              ),
              rowid: detail.Rowid,
            }}
          />
        </>
      )}
    </Card>
  );
};
