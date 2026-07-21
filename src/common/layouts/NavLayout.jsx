import { Outlet } from 'react-router-dom';

import styled from 'styled-components';

import NavBar from '../../components/Navbar';
import Footer from '../../components/Footer';
const Layout = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export default function NavLayout() {
  return (
    <Layout>
      <NavBar />
      <Outlet />
      <Footer/>
    </Layout>
  );
}