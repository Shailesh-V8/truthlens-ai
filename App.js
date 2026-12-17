import React,{useState} from 'react';
import {SafeAreaView,ScrollView,View,Text,TextInput,Pressable,StyleSheet} from 'react-native';
import {CameraView,useCameraPermissions} from 'expo-camera';
import {useAudioRecorder,RecordingPresets,AudioModule} from 'expo-audio';
export default function App(){
 const [mode,setMode]=useState('Home'),[consent,setConsent]=useState(false),[permission,request]=useCameraPermissions(),[a,A]=useState(''),[b,B]=useState(''),[result,R]=useState(''),[recording,S]=useState(false),[error,E]=useState('');
 const recorder=useAudioRecorder(RecordingPresets.HIGH_QUALITY);
 const button=(label,fn)=><Pressable key={label} style={s.button} onPress={fn}><Text style={s.btn}>{label}</Text></Pressable>;
 async function audio(){try{if(recording){await recorder.stop();S(false);R('Recording stopped. Acoustic analysis is not implemented.');}else{const p=await AudioModule.requestRecordingPermissionsAsync();if(!p.granted){E('Microphone permission denied');return;}await recorder.prepareToRecordAsync();recorder.record();S(true);R('');}}catch(e){E(String(e));}}
 function compare(){if(!a.trim()||!b.trim()){R('Enter both statements.');return;}R(a.trim().toLowerCase()===b.trim().toLowerCase()?'Statements match textually. This does not establish truth.':'Statements differ in wording. Review context and ask for clarification; no contradiction or deception is established.');}
 return <SafeAreaView style={s.root}><ScrollView contentContainerStyle={s.page}><Text style={s.brand}>BEHAVIQ</Text><Text style={s.title}>Understand. Evolve. Excel.</Text><Text style={s.copy}>Communication observation • Free prototype</Text><Text style={s.copy}>Behaviour cannot establish whether a person is lying.</Text>
 {mode==='Home'?<>{['Camera','Voice','Statements','Privacy'].map(m=>button(m,()=>{setMode(m);R('');E('');setConsent(false);}))}</>:<>{!recording&&button('Back',()=>{setMode('Home');setConsent(false);})}<Text style={s.title}>{mode}</Text>
 {['Camera','Voice'].includes(mode)&&!consent&&button('Everyone being recorded has consented',()=>setConsent(true))}
 {mode==='Camera'&&consent&&(!permission?.granted?button('Enable camera',request):<><CameraView style={{height:320,borderRadius:16}} facing="front"/><Text style={s.copy}>Live preview only. Landmark tracking not yet implemented.</Text></>)}
 {mode==='Voice'&&consent&&button(recording?'Stop recording':'Record audio',audio)}
 {mode==='Statements'&&<><TextInput multiline style={s.input} placeholder="First statement" placeholderTextColor="#9aabb8" value={a} onChangeText={A}/><TextInput multiline style={s.input} placeholder="Second statement" placeholderTextColor="#9aabb8" value={b} onChangeText={B}/>{button('Compare wording',compare)}{button('Clear',()=>{A('');B('');R('');})}</>}
 {mode==='Privacy'&&<Text style={s.copy}>No cloud upload, ads or account in this prototype. Audio is recorded to local app storage; recording deletion controls are not yet implemented. Only record consenting adults. Do not use for employment, legal or other high-stakes decisions.</Text>}
 {!!result&&<Text style={s.copy}>{result}</Text>}{!!error&&<Text style={s.copy}>{error}</Text>}</>}
 </ScrollView></SafeAreaView>;
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:'#091723'},page:{padding:24,paddingTop:48,gap:16},brand:{color:'#53e0cb',fontWeight:'800',letterSpacing:3},title:{color:'#fff',fontSize:32,fontWeight:'700'},copy:{color:'#c1d1dc',fontSize:16,lineHeight:24},button:{backgroundColor:'#174b49',padding:18,borderRadius:14},btn:{color:'#a8fff1',fontSize:17,fontWeight:'600'},input:{backgroundColor:'#182b39',color:'white',padding:16,borderRadius:12,minHeight:90}});
