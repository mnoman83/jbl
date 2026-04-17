import React, { useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Box,
  Typography,
} from '@mui/material';
import { Close } from '@mui/icons-material';
import { toast } from 'react-toastify';

interface AddPhoneNumberProps {
  isOpen: boolean;
  handleClose: () => void;
}

const AddPhoneNumber: React.FC<AddPhoneNumberProps> = ({ isOpen, handleClose }) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState<string>("");

  const handleAddPhoneNumber = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate phone number length and only numbers
    if (!/^\d{10,14}$/.test(phoneNumber)) {
      setError("Phone number must be between 10 and 14 digits and contain only numbers.");
      return;
    }

    setError(""); // Clear any previous errors

    // Simulate adding the phone number (you can replace this with your actual logic)
    toast.success("Phone number added successfully!");
    setPhoneNumber(""); // Clear the input field after successful submission
    handleClose(); // Close the modal after successful submission
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhoneNumber(value);

    // Validate input as user types and remove error if valid
    if (/^\d{10,14}$/.test(value)) {
      setError(""); // Clear error if valid
    } else {
      setError("Phone number must be between 10 and 14 digits and contain only numbers.");
    }
  };

  const isButtonDisabled = !phoneNumber || error !== "";

  return (
    <Dialog open={isOpen} onClose={handleClose} fullWidth maxWidth="xs">
      <Box sx={{ borderRadius: '2px', p: 2 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" px={2} pt={1}>
          <DialogTitle sx={{ p: 0, fontWeight: 'bold', fontSize: '1.25rem' }}>Add Phone Number</DialogTitle>
          <IconButton onClick={handleClose}>
            <Close />
          </IconButton>
        </Box>
        <hr style={{ margin: '10px -15px', borderColor: '#F0ECEC' }} />
        <DialogContent>
          <Box mb={2}>
            <Typography variant="body2" gutterBottom sx={{ mb: 1.5, fontWeight: '500', fontSize: '14px' }}>Phone Number</Typography>
            <Box display="flex" alignItems="center" border="1px solid #F0ECEC" borderRadius="2px" p={1}>
              <input
                type="text"
                value={phoneNumber}
                onChange={handlePhoneNumberChange}
                style={{ flexGrow: 1, border: 'none', outline: 'none', fontSize: '14px', padding: 7 }}
                placeholder="Enter Phone Number"
              />
            </Box>
            {error && <Typography color="error" variant="body2" sx={{ mt: 1 }}>{error}</Typography>}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            color="primary"
            onClick={handleAddPhoneNumber}
            fullWidth
            disabled={isButtonDisabled}
            style={{
              backgroundColor: isButtonDisabled ? '#e0e0e0' : '#3f51b5',
              color: '#fff',
              margin: "0px 17px",
              padding: '8px',
              borderRadius: 0 
            }}
          >
            Add Phone Number
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default AddPhoneNumber;
