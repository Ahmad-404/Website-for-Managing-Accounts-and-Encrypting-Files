import React, {useState} from "react";
import { Box, Button, TextField } from "@mui/material";

import { authFetch } from "../api";

const emptyAccount = {
  account: '',
  username: '',
  password: '',
  url: ''
};

const AddAccount = ({ onAdded }) => {
  const [account, setAccount] = useState(emptyAccount);
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setAccount(data => ({
      ...data,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
        const response = await authFetch('socials/create/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(account)
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        setAccount(emptyAccount);
        setMessage('Account added.');
        onAdded();
    } catch (error) {
        console.error('Error:', error);
        setMessage('The account was not added.');
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, my: 3 }}
    >
      <TextField
        required
        size="small"
        id="account"
        name="account"
        label="Account"
        value={account.account}
        onChange={handleChange}
      />
      <TextField
        required
        size="small"
        id="account-username"
        name="username"
        label="Username"
        autoComplete="off"
        value={account.username}
        onChange={handleChange}
      />
      <TextField
        required
        size="small"
        id="account-password"
        name="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        value={account.password}
        onChange={handleChange}
      />
      <TextField
        required
        size="small"
        id="account-url"
        name="url"
        label="Link"
        value={account.url}
        onChange={handleChange}
      />
      <Button type="submit" variant="contained">Add account</Button>
      <span>{message}</span>
    </Box>
  );
};

export default AddAccount;
