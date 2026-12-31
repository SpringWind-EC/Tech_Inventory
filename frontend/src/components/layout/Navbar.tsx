import { NavLink, useNavigate } from 'react-router-dom'
//import './Navbar.css'

import { AppBar, Toolbar, Typography, Stack, Button } from '@mui/material'

import { useAuth } from '../../provider/AuthContext'

function Navbar() {
  const { isLoggedIn, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <AppBar position="static" color="inherit" elevation={1}>
      <Toolbar sx={{ gap: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>
          TECH INVENTORY
        </Typography>
        <Stack
          component="nav"
          direction={'row'}
          spacing={1}
          sx={{
            flexGrow: 1,
            '& .active': {
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
            },
          }}
        >
          <Button component={NavLink} to="/" color="inherit">
            Home
          </Button>
          <Button component={NavLink} to="/inventory" color="inherit">
            Inventory
          </Button>
          <Button component={NavLink} to="/warehouses" color="inherit">
            Warehouse
          </Button>
          <Button component={NavLink} to="/about" color="inherit">
            About Us
          </Button>
        </Stack>

        {!isLoggedIn ? (
          <Button
            component={NavLink}
            to="/login"
            color="inherit"
            sx={{ flexGrow: 0.05, bgcolor: '#b0f7f7' }}
          >
            {' '}
            Login{' '}
          </Button>
        ) : (
          <Button variant="outlined" color="error" onClick={handleLogout}>
            Logout
          </Button>
        )}
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
