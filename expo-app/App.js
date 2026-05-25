import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const riskyTerms = ['locked','verify','immediately','suspended','urgent','password','pin','otp','code','bank','click','http','transfer','account','confirm','security alert'];
const manipulationTerms = ['immediately','urgent','avoid suspension','final warning','limited time','right now','do not tell anyone'];

function scoreText(text){
  const t = text.toLowerCase();
  let score = 5;
  riskyTerms.forEach(term => { if(t.includes(term)) score += 7; });
  manipulationTerms.forEach(term => { if(t.includes(term)) score += 12; });
  if(/https?:\/\//i.test(text)) score += 18;
  if(/\b\d{4,8}\b/.test(text)) score += 10;
  return Math.min(99, score);
}
function getFlags(text){
  const t = text.toLowerCase();
  const out=[];
  if(/https?:\/\//i.test(text)) out.push('Suspicious link detected');
  if(t.includes('bank') || t.includes('account')) out.push('Banking impersonation pattern');
  if(manipulationTerms.some(term=>t.includes(term))) out.push('Urgency or emotional pressure tactic');
  if(t.includes('code') || t.includes('pin') || t.includes('password') || t.includes('otp')) out.push('Sensitive information request');
  return out.length ? out : ['No major scam pattern detected'];
}
export default function App(){
  const [message,setMessage] = useState('Your bank account is locked. Verify immediately to avoid suspension: http://secure-bank-login.example');
  const [scanned,setScanned] = useState(false);
  const [callDemo,setCallDemo] = useState(false);
  const score = useMemo(()=> scanned ? scoreText(message) : callDemo ? 96 : 0,[message,scanned,callDemo]);
  const risk = score > 70 ? 'High Risk' : score > 40 ? 'Medium Risk' : score > 0 ? 'Low Risk' : 'Ready';
  const flags = scanned ? getFlags(message) : callDemo ? ['Banking impersonation detected','Verification code request detected','Urgency pressure detected'] : [];
  return <SafeAreaView style={styles.safe}><StatusBar style="light"/><ScrollView contentContainerStyle={styles.container}>
    <View style={styles.hero}>
      <Text style={styles.badge}>AI Scam Protection</Text>
      <Text style={styles.title}>ShieldAI</Text>
      <Text style={styles.subtitle}>Think Before You Trust.</Text>
      <Text style={styles.copy}>Analyze scam messages, detect pressure tactics, and get clear safety guidance before you act.</Text>
      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={()=>setScanned(true)}><Text style={styles.buttonText}>Scan SMS</Text></TouchableOpacity>
        <TouchableOpacity style={styles.buttonGhost} onPress={()=>{setCallDemo(true);setScanned(false)}}><Text style={styles.buttonText}>Demo Call</Text></TouchableOpacity>
      </View>
    </View>
    <View style={styles.cardRow}>
      <View style={{flex:1}}><Text style={styles.label}>Live Protection</Text><Text style={styles.risk}>{risk}</Text><Text style={styles.copySmall}>{score>70?'Potential scam detected. Stop and verify with official channels.':'Paste a message or run the demo call.'}</Text></View>
      <View style={[styles.meter,{borderColor:score>70?'#ff4f5e':score>40?'#ffd166':'#54e6a5'}]}><Text style={styles.meterText}>{score}%</Text></View>
    </View>
    <View style={styles.card}><Text style={styles.label}>SMS / WhatsApp Analyzer</Text><TextInput multiline style={styles.input} value={message} onChangeText={(v)=>{setMessage(v);setScanned(false);setCallDemo(false)}}/><TouchableOpacity style={styles.fullButton} onPress={()=>{setScanned(true);setCallDemo(false)}}><Text style={styles.buttonText}>Analyze Message</Text></TouchableOpacity></View>
    {(scanned||callDemo) && <View style={styles.result}><Text style={styles.resultTitle}>Detected Red Flags</Text>{flags.map((f,i)=><Text key={i} style={styles.flag}>• {f}</Text>)}<Text style={styles.reco}>Recommendation: Do not click links or share codes. Contact the bank through the official app or phone number.</Text></View>}
    {callDemo && <View style={styles.card}><Text style={styles.label}>Voice Call Simulation</Text><Text style={styles.copy}>Caller: This is your bank. Your account has suspicious activity. Confirm your verification code immediately.</Text></View>}
  </ScrollView></SafeAreaView>
}
const styles=StyleSheet.create({safe:{flex:1,backgroundColor:'#07111f'},container:{padding:18,paddingBottom:42},hero:{backgroundColor:'#13233a',borderRadius:28,padding:24,marginBottom:16},badge:{color:'#cde7ff',fontWeight:'800',marginBottom:18},title:{fontSize:48,color:'#fff',fontWeight:'900'},subtitle:{fontSize:22,color:'#dceaff',fontWeight:'800'},copy:{color:'#b8c7dc',fontSize:16,lineHeight:24,marginTop:12},copySmall:{color:'#b8c7dc',fontSize:14,lineHeight:20},row:{flexDirection:'row',gap:12,marginTop:18},button:{flex:1,backgroundColor:'#3b82f6',borderRadius:18,padding:15,alignItems:'center'},buttonGhost:{flex:1,backgroundColor:'rgba(255,255,255,.08)',borderRadius:18,padding:15,alignItems:'center'},buttonText:{color:'#fff',fontWeight:'900'},card:{backgroundColor:'#0e1b2e',borderRadius:24,padding:20,marginBottom:16},cardRow:{backgroundColor:'#0e1b2e',borderRadius:24,padding:20,marginBottom:16,flexDirection:'row',alignItems:'center',gap:14},label:{color:'#8dbff7',fontWeight:'900',letterSpacing:1.2,fontSize:12,textTransform:'uppercase'},risk:{color:'#fff',fontSize:28,fontWeight:'900',marginVertical:6},meter:{width:86,height:86,borderRadius:43,borderWidth:3,alignItems:'center',justifyContent:'center'},meterText:{color:'#fff',fontWeight:'900',fontSize:22},input:{minHeight:140,backgroundColor:'#091629',color:'#fff',borderRadius:18,padding:14,fontSize:16,textAlignVertical:'top',marginTop:12},fullButton:{backgroundColor:'#3b82f6',borderRadius:18,padding:16,alignItems:'center',marginTop:12},result:{backgroundColor:'rgba(255,79,94,.12)',borderColor:'rgba(255,79,94,.35)',borderWidth:1,borderRadius:24,padding:20,marginBottom:16},resultTitle:{color:'#fff',fontSize:20,fontWeight:'900',marginBottom:8},flag:{color:'#f7d6da',fontSize:16,marginVertical:4},reco:{color:'#fff',fontSize:15,lineHeight:22,marginTop:12,fontWeight:'700'}});
