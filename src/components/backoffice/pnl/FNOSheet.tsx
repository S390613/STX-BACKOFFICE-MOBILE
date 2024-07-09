import {
  Box,
  Divider,
  Stack,
  Typography,
  Modal
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { FNOPLReport, FNOPLReportResponse } from 'types/portfolio';
import { N } from 'utils/number';

type Props = { report: FNOPLReport | FNOPLReportResponse, onClose: Function, open: boolean };

type TextElementProps = { text: string, value: number, isCurrency: boolean }

let TextElement = ({ text, value, isCurrency }: TextElementProps) => {
  return (<>
    <Typography >
      {text}
    </Typography>
    <Typography sx={{
      position: 'absolute',
      right: 20
    }}>
      {isCurrency ? N(value).format() : value}
    </Typography>
  </>)
}

export const FNOSheet = ({ report, onClose, open }: Props) => {
  return (<>
    <Modal
      open={open}
      onClose={(event, reason): void => {
        if (reason === 'backdropClick' || reason === 'escapeKeyDown') {
          return;
        }
        onClose();
      }}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          height: 'auto',
          width: '30%',
        }}
      >  <Box
        sx={{
          position: 'relative',
          p: '0.7rem 0.7rem',
          height: '100%',
          width: '100%',
          borderRadius: '0.44rem',
          bgcolor: 'background.paper',
          overFlow: 'auto',
          justifyContent: 'flex-end',

        }}
      >
          <Stack direction={'column'} gap={1} >
            <Box
              sx={{
                display: 'flex',
                mb: '40px'
              }}
            >
              <CloseIcon
                onClick={() => {
                  onClose()
                }}
                sx={{
                  cursor: 'pointer',
                  color: '#707070',
                  height: '20px',
                  width: '20px',
                  position: 'absolute',
                  right: 10,


                }}
              />
            </Box>
            <Stack direction={'row'}>
              <TextElement text={'Total Brokerage'} value={report.brokerage} isCurrency />
            </Stack>
            <Divider></Divider>
            <Stack direction={'row'}>
              <TextElement text={'STT'} value={report.sttCharges} isCurrency />
            </Stack>
            <Divider></Divider>
            <Stack direction={'row'} >
              <TextElement text={'Service Tax'} value={report.serviceTax} isCurrency />
            </Stack>
            <Divider></Divider>
            <Stack direction={'row'}>
              <TextElement text={'Sebi Tax'} value={report.sebiTax} isCurrency />
            </Stack>
            <Divider></Divider>
            <Stack direction={'row'}>
              <TextElement text={'Turn Tax'} value={report.turnTax} isCurrency />
            </Stack>
            <Divider></Divider>
            <Stack direction={'row'}>
              <TextElement text={'Broker Charge'} value={report.brokerCharges} isCurrency />
            </Stack>
            <Divider></Divider>
            <Stack direction={'row'}>
              <TextElement text={' Other Charges'} value={report.otherCharges} isCurrency />
            </Stack>
          </Stack>
        </Box>
      </Box>
    </Modal>
  </>
  )
}