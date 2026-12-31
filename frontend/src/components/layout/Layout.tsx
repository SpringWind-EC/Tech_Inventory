import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
//import './Layout.css';

import { Container } from '@mui/material'

function Layout() {
  return (
    <>
      <Navbar />
      <Container component="main" maxWidth={false} sx={{ py: 2 }}>
        <Outlet />
      </Container>
    </>
  )
}

export default Layout
