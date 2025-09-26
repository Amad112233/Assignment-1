import React from 'react';
import { View, Text, Button } from 'react-native';

const user = {
  name: 'Your Name',
  skills: ['React Native', 'Guitar', 'Photography'],
  bio: 'A passionate developer and musician looking to share my skills with the world.'
};

export default function ProfileScreen({navigation}){
  return (
    <View style={{flex:1, padding:16}}>
      <Text style={{fontSize:22}}>{user.name}</Text>
      <Text style={{marginVertical:8}}>{user.bio}</Text>
      <Text style={{fontWeight:'bold'}}>Skills:</Text>
      {user.skills.map((s,i)=>(<Text key={i}>- {s}</Text>))}
    </View>
  );
}