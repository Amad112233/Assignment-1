import React, {useState} from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';

export default function CreatePostScreen({navigation}){
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const post = ()=>{
    console.log('New post:', title, description);
    Alert.alert('Posted (dummy)', 'Your post was logged to console.');
    navigation.goBack();
  }
  return (
    <View style={{flex:1, padding:16}}>
      <Text style={{fontSize:20}}>Create Skill Offer</Text>
      <TextInput placeholder="Title" value={title} onChangeText={setTitle} style={{borderWidth:1, padding:8, marginVertical:8}} />
      <TextInput placeholder="Description" value={description} onChangeText={setDescription} style={{borderWidth:1, padding:8, marginVertical:8}} multiline />
      <Button title="Post" onPress={post} />
    </View>
  );
}