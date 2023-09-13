import axios from 'axios';
import { toast } from 'react-hot-toast';

export const handleError = (err: unknown) => {
  if (axios.isAxiosError(err)) {
    if (err.response) {
      toast.error(
        `${err.response.status} ${err.response.statusText}: ${
          err.response.data.message || 'Unknown Error Occurred'
        }`
      );
    } else {
      toast.error([err.code, err.message].join(': '));
    }
  } else if (err instanceof Error) {
    toast.error([err.name, err.message].join(': '));
  } else {
    toast.error('Unknown Error Occurred');
  }
};
