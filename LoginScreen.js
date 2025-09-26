import React, {useState} from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function LoginScreen({navigation}){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = ()=>{
    console.log('Logging in with', email);
    // dummy login - navigate to Home
    navigation.replace('Home');
  }
  return (
    <View style={{flex:1, justifyContent:'center', padding:20}}>
      <Text style={{fontSize:24, marginBottom:20}}>SkillSwap - Login</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{borderWidth:1, marginBottom:10, padding:8}} />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={{borderWidth:1, marginBottom:10, padding:8}} />
      <Button title="Login" onPress={login} />
      <View style={{height:10}} />
      <Button title="Sign Up (dummy)" onPress={login} />
    </View>
  );
}