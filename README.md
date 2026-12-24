# Website for Managing Accounts and Encrypting Files

A website that saves account details with encrypted passwords, and encrypts and decrypts files. Personal project, built in 2024 with React and Django.

## What it does

- Sign up and sign in. Login passwords are stored as hashes, not as text.
- Shows your saved accounts. Their passwords are stored encrypted (Fernet) and decrypted only when the page shows them.
- Suggests a new random password for each account, and logs every time you press its Link button.
- Encrypts a file with AES and decrypts it again.

## Run it on your computer

You need Python and Node.js. Tested with Python 3.12 and Node.js 20.

Start the server from the `back` folder:

```
pip install -r requirements.txt
python rs2.py
python manage.py migrate
python manage.py runserver
```

`rs2.py` creates the key for the saved passwords. Run it only once, because a new key cannot read accounts saved with the old one.

Start the page from the `Front` folder, in a second terminal:

```
npm install
npm start
```

Then open http://localhost:3000 and sign up.

## Add an account

There is no page for this yet. Open http://127.0.0.1:8000/api/customers/socials/create/, paste this into the Content box and press POST:

```json
{
  "customer": 1,
  "account": "Example",
  "username": "demo",
  "password": "demo-password",
  "url": "https://example.com"
}
```

`customer` is the user's number. The first person to sign up is 1.

## Where the files go

The server keeps one file at a time in the `back` folder: `encrypted_file`, its key in `key_file`, and `decrypted_file.png` after you press Decryption. A new upload replaces the last one.

## Before you use it

This is a learning project for your own computer, so do not save real passwords in it. The keys and the database are created on your computer and are not part of this repository.
