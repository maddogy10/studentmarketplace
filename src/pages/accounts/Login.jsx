import {Link, useNavigate, useLocation} from 'react-router-dom'
import styled from 'styled-components'
import { useState } from 'react';
import { useUser } from '../../common/contexts/UserContext';

import GoogleButton from '../../common/atoms/GoogleButton';
import { Form, FormTitle } from '../../common/form/Form';
import { Input } from '../../common/form/Input';
import SubmitButton from '../../common/form/SubmitButton';
import { RedSpan } from '../../common/form/styles';
import {StyledPage, StyledButton} from './styles';
const StyledLink = styled(Link)`
  color: #007bff;
  text-decoration: none;
  font-size: 0.9rem;
  margin-top: -10px;
  align-self: flex-end;
  &:hover {
  text-decoration: underline;
}
`;



function mapAuthCodeToMessage(authCode) {
  switch (authCode) {
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/invalid-credential":
      return "Email or password is incorrect. Please try again.";
    case "auth/email-not-verified":
      return "Please verify your email before logging in.";
    default: 
      return "An unexpected error occurred. Please try again.";
  }
}

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const {login, googleAuth} = useUser();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [formState, setFormState] = useState({
    email: '',
    password: '',
  });

  const signupMessage = location.state?.message;

  const handleChange = (e) => {
    setFormState({...formState, [e.target.name]: e.target.value});
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await login(formState.email, formState.password);
      navigate('/', {replace: true});
      console.log('Login successful');
    } catch (error) {
      setError(mapAuthCodeToMessage(error.code));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleAuth();
      navigate('/', {replace: true});
    } catch (error) {
      setError(error.message);
    }
  }
  console.log({
    StyledPage,
  Form,
  FormTitle,
  Input,
  SubmitButton,
  GoogleButton,
  RedSpan,
  });
  return (
    <StyledPage>
      <Form onSubmit={handleSubmit}>
        <FormTitle>Log In</FormTitle>
        {signupMessage && (
          <div style={{color: "green", marginBottom: '10px'}}>
            {signupMessage}
          </div>
        )}
        {error && <RedSpan>{error}</RedSpan>}
        <Input.Text title='Email' name='email' placeholder='jsmith or j@example.com' value = {formState.email} onChange={handleChange} required/>
        <Input.Password
          title='Password'
          name='password'
          value={formState.password}
          onChange={handleChange}
          required
        />
        <StyledLink to='/forgot-password'>Forgot Password?</StyledLink>
        <SubmitButton disabled={isLoading}>{isLoading ? 'Logging in...' : 'Log In'} </SubmitButton>
        <StyledButton type="button" onClick={() => navigate('/signup')} style={{width: '100%'}}>Sign Up</StyledButton>
        <GoogleButton onClick={handleGoogleLogin} isLoading={isLoading} text='Sign in with Google'></GoogleButton>
      </Form>
    </StyledPage>
  );
}
