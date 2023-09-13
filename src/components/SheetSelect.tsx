import { ArrowDropDown, Check, Close } from '@mui/icons-material';
import {
  Box,
  Button,
  ButtonProps,
  Drawer,
  IconButton,
  MenuItem,
  Select,
  Typography,
} from '@mui/material';
import React from 'react';

type Props<T> = Omit<ButtonProps<'button'>, 'onChange'> & {
  value: T;
  label: string;
  options: {
    value: T;
    label: string;
  }[];
  onChange: (value: T) => void;
};

export const SheetSelect = <T extends string>({
  value,
  label,
  onChange,
  options,
  sx,
  ...rest
}: Props<T>) => {
  const [open, setOpen] = React.useState<boolean>(false);
  const selected = options.find((opt) => opt.value === value) || options[0];

  return (
    <>
      <Button
        variant='outlined'
        onClick={() => setOpen(true)}
        sx={{
          display: { xs: 'flex', md: 'none' },
          color: 'text.primary',
          borderColor: 'divider',
          '&:hover': {
            borderColor: 'divider',
          },
          fontWeight: 400,
          justifyContent: 'space-between',
          height: '36px',
          py: 0,
          minWidth: 'unset',
          ...sx,
        }}
        fullWidth
        endIcon={<ArrowDropDown />}
        {...rest}
      >
        {selected?.label}
      </Button>
      <Drawer open={open} anchor='bottom' onClose={() => setOpen(false)}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            p: 2,
            pb: 0,
          }}
        >
          <Typography variant='h2'>{label}</Typography>
          <IconButton onClick={() => setOpen(false)}>
            <Close />
          </IconButton>
        </Box>
        <Box>
          {options.map((opt) => (
            <Box
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              sx={{
                borderBottom: '1px solid',
                borderColor: 'divider',
                pl: 2,
                pr: 3,
                py: 1.5,
                display: 'flex',
                justifyContent: 'space-between',
                cursor: 'pointer',
              }}
            >
              <Typography
                variant='body1'
                color={
                  selected.value === opt.value ? 'primary.main' : 'text.primary'
                }
              >
                {opt.label}
              </Typography>
              {selected.value === opt.value && (
                <Check fontSize='small' color='primary' />
              )}
            </Box>
          ))}
        </Box>
      </Drawer>
      <Select
        value={value === '' ? 'all' : value}
        onChange={(e) =>
          onChange(e.target.value === 'all' ? ('' as T) : (e.target.value as T))
        }
        sx={{ display: { xs: 'none', md: 'block' } }}
      >
        {options.map((opt) => (
          <MenuItem
            key={opt.value}
            value={opt.value === '' ? 'all' : opt.value}
          >
            {opt.value === '' ? opt.label : opt.label || opt.value}
          </MenuItem>
        ))}
      </Select>
    </>
  );
};
