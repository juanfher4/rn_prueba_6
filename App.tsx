import { StyleSheet, Text, useWindowDimensions, View } from 'react-native'
import React, { useState } from 'react'
import { Button } from 'react-native-paper'



// RENDERIZADO
export default function App() {
  // VARIABLES DE ESTADO
  const [sueldo, setSueldo] = useState(1000) //HOOKS


  const tam = useWindowDimensions()
  console.log(`Se ha producido un renderizado. Ancho=${tam.width} Alto=${tam.height}`)
  return (
    <View style={{flex:1, justifyContent:"center", alignItems:"center"}}>
      <Text>Sueldo: {sueldo}€</Text>
      <Button style={{margin:5}}  mode='contained' onPress={ ()=> {
        setSueldo(sueldo+100)
        console.log(`He cambiado el sueldo a ${sueldo}`)
        } 
      }
      >Subir 100€</Button>
      {
        sueldo>0 && (
        <Button style={{margin:5}} mode='contained' onPress={ ()=> {
        setSueldo(sueldo-100)
        console.log(`He cambiado el sueldo a ${sueldo}`)
        } 
      }
      >Bajar 100€</Button>
    )
      }
      
    </View>
  )
}

const styles = StyleSheet.create({})
