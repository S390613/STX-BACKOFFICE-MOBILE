import { InfoOutlined } from '@mui/icons-material';
import {
    Box,
    Drawer,
    Grow,
    IconButton,
    Paper,
    Popper,
    Stack,
    Typography,
} from '@mui/material';
import React from 'react';
import { useSelector } from 'store';
import { getDrawerProps } from 'utils/responsive';
import {
    Summary,
    unbilled_charges
} from 'types/ledger';
export const InfoButton = ({ summaryData }: { summaryData: Summary | undefined }) => {
    const { theme } = useSelector((state) => state.app);

    const [open, setOpen] = React.useState<boolean>(false);
    const el = React.useRef<HTMLButtonElement | null>(null);

    const content = (
        <Box >
            <Typography variant="h6" fontWeight="bold" gutterBottom>
                Unbilled Charges
            </Typography>
            <Box sx={{
                padding: "15px",
                backgroundColor: theme == 'light' ? "#E8F2FC" : '#292B35',
                border: `2px dashed ${theme == 'light' ? "#BCD1E0" : '#717171'}`,
                borderRadius: "12px",
                position: "relative",
                fontSize: '12px',
                textAlign: "left",
            }}>
                <Stack gap={1} >
                    {summaryData?.unbilled_breakup.map((obj: unbilled_charges) => {
                        return (
                            <Stack direction={'row'} justifyContent={'space-between'} gap={1} sx={{
                                display: "flex",
                                alignItems: "center",
                                width: "100%",
                            }}>
                                <Typography>{obj.charge_name} </Typography>
                                <div style={{
                                    flexGrow: 1,
                                    borderBottom: `2px dashed ${theme == 'light' ? "#BCD1E0" : '#717171'}`,
                                }}></div>

                                <Typography>{obj.charge_amt.toFixed(2)} </Typography>
                            </Stack>)
                    })}
                </Stack>
                <div style={{
                    position: "absolute",
                    width: "20px",
                    height: "20px",
                    backgroundColor: theme == 'light' ? "#FFFFFF" : '#20222C',
                    bottom: "-10px",
                    left: "-10px",
                    borderRadius: "50%",
                }}></div>
                <div style={{
                    content: '""',
                    position: "absolute",
                    width: "20px",
                    height: "20px",
                    backgroundColor: theme == 'light' ? "#FFFFFF" : '#20222C',
                    bottom: "-10px",
                    right: '-10px',
                    borderRadius: "50%",
                }}></div>
            </Box>
            <Box sx={{
                padding: "15px",
                backgroundColor: theme == 'light' ? "#E8F2FC" : '#292B35',
                border: `2px dashed ${theme == 'light' ? "#BCD1E0" : '#717171'}`,
                borderTop: 'none',
                borderRadius: "12px",
                position: "relative",
                textAlign: "left",
            }}>
                <Stack direction={'row'} justifyContent={'space-between'} gap={1} sx={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                }}>
                    <Typography>Total </Typography>
                    <div style={{
                        flexGrow: 1,
                        borderBottom: `2px dashed ${theme == 'light' ? "#BCD1E0" : '#717171'}`,
                    }}></div>

                    <Typography style={{ fontWeight: '500' }}>{summaryData?.unbilled_charged}</Typography>
                </Stack>
                <div style={{
                    position: "absolute",
                    width: "20px",
                    height: "20px",
                    backgroundColor: theme == 'light' ? "#FFFFFF" : '#20222C',
                    top: "-10px",
                    left: "-10px",
                    borderRadius: "50%",
                }}></div>
                <div style={{
                    position: "absolute",
                    width: "20px",
                    height: "20px",
                    backgroundColor: theme == 'light' ? "#FFFFFF" : '#20222C',
                    top: "-10px",
                    right: '-10px',
                    borderRadius: "50%",
                }}></div>
            </Box >
        </Box >
    );

    return (
        <><IconButton
            sx={{ color: 'primary.main' }}
            ref={el}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onClick={() => setOpen(true)}
        >
            <InfoOutlined
                sx={{
                    height: "20px",
                    width: "20px",
                }}
                color='primary' />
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
                    <Paper sx={{
                        p: 2,
                        maxWidth: 400,
                        backgroundColor: theme == 'light' ? "#FFFFFF" : '#20222C',
                        boxShadow: '0px 4px 15px 0px #0000002B'

                    }}>{content}</Paper>
                </Grow>
            </Popper>
        </>)
};
