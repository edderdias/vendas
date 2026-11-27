import axios from 'axios';
import { useState } from 'react';
import { NativeSyntheticEvent, TextInputChangeEventData, View } from 'react-native';

import logo from '../../../assets/images/logo.png';
import Button from '../../../shared/components/button/Button';
import Input from '../../../shared/components/input/input';
import { theme } from '../../../shared/themes/theme';
import { ContainerLogin, ImageLogo } from '../styles/login.style';

const Login = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleOnPress = async () => {
    setLoading(true);
    await axios
      .post('http://192.168.18.152:8080/auth', {
        email,
        password,
      })
      .catch(() => {
        setErrorMessage('Usuário ou senha inválidos.');
      });
    setLoading(false);

    console.log('Clicou');
  };

  const handleOnChangeEmail = (event: NativeSyntheticEvent<TextInputChangeEventData>) => {
    setErrorMessage('');
    setEmail(event.nativeEvent.text);
  };

  const handleOnChangePassword = (event: NativeSyntheticEvent<TextInputChangeEventData>) => {
    setErrorMessage('');
    setPassword(event.nativeEvent.text);
  };

  return (
    <View>
      <ContainerLogin>
        <ImageLogo resizeMode="center" source={logo} />
        <Input
          value={email}
          errorMessage={errorMessage}
          margin="0px 0px 4px 8px"
          placeholder="Digite seu email"
          title="Email:"
          onChange={handleOnChangeEmail}
        />
        <Input
          value={password}
          errorMessage={errorMessage}
          margin="0px 0px 4px 8px"
          placeholder="Digite sua senha"
          title="Senha:"
          secureTextEntry
          onChange={handleOnChangePassword}
        />
        {/* <Icon name="home3" /> */}
        <Button
          type={theme.buttons.buttonsTheme.primary}
          loading={loading}
          margin="16px"
          title="Entrar"
          onPress={handleOnPress}
        />
      </ContainerLogin>
    </View>
  );
};

export default Login;
