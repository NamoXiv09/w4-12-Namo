import { View, Text, TextInput,TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useState, useEffect } from "react";

export default function Home(){
    const [text, setText] = useState("")
    const [fruit, setFruit] = useState("") 

    // สั่งให้โหลดคำตอบเปิดแอป
    useEffect(() => {
        loadFruit()
    }, [])

    //ฟังก์ชันบันทึก
    async function saveFruit(){
        await AsyncStorage.setItem("fruit", text)
        setFruit(text)
        setText("")
    }

        // ฟังก์ชันโหลดค่า
        async function loadFruit() {
            const data = await AsyncStorage.getItem("fruit")
            if(data != "" ){
                setFruit(data!.toString())
            }
        }

        // ฟังก์ชันลบ
        async function removeFruit() {
            await AsyncStorage.removeItem("fruit")
            setFruit("")
        }

    return(
        <View style={myStyles.container}>
            {/* แสดวสิ่งที่บันทึห */}

            <Text>Fruite : {fruit}</Text>
            {/* รับข้อความ */}

            <TextInput style={myStyles.input} value={text} onChangeText={setText} />
            {/* ปุ่มบันทึก */}
            <TouchableOpacity onPress={saveFruit} >
                <Text>Save</Text>
            </TouchableOpacity>

            {/* ปุ่มลบ */}
             <TouchableOpacity  style={myStyles.saveBT} onPress={removeFruit} >
                <Text>Delete</Text>
            </TouchableOpacity>
        </View>
    )
}

const myStyles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        gap:10
    },
    input:{
        borderWidth:1,
        width:"80%",
    },
    saveBT:{
        backgroundColor:"green",
        borderRadius:9,
        textAlign:"center",
        width:80,
        height:30,
        alignItems:"center"
    }
})