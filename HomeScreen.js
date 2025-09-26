import React from 'react';
import { View, Text, FlatList, Button, TouchableOpacity } from 'react-native';

const dummyOffers = [
  { id: '1', title: 'Python Tutoring', user: 'Ali' },
  { id: '2', title: 'Guitar Lessons', user: 'Fatima' },
  { id: '3', title: 'Drawing Basics', user: 'Ahmed' },
  { id: '4', title: 'Yoga & Meditation', user: 'Sara' },
];

export default function HomeScreen({navigation}){
  return (
    <View style={{flex:1, padding:16}}>
      <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
        <Text style={{fontSize:22}}>Home Feed</Text>
        <Button title="Profile" onPress={()=>navigation.navigate('Profile')} />
      </View>
      <FlatList
        data={dummyOffers}
        keyExtractor={item=>item.id}
        renderItem={({item})=>(
          <View style={{padding:12, borderWidth:1, marginVertical:8, borderRadius:8}}>
            <Text style={{fontSize:18}}>{item.title}</Text>
            <Text>By {item.user}</Text>
            <View style={{height:8}}/>
            <TouchableOpacity onPress={()=>alert('Book session - dummy')}>
              <Text style={{color:'blue'}}>Book Session</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <Button title="Create Post" onPress={()=>navigation.navigate('CreatePost')} />
    </View>
  );
}