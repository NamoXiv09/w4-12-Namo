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
            <View style={myStyles.card}>
            {/* แสดงสิ่งที่บันทึห */}

            <Text style={myStyles.headText} >Fruite : {fruit}</Text>
            {/* รับข้อความ */}

            <TextInput style={myStyles.input} value={text} onChangeText={setText} />
            {/* ปุ่มบันทึก */}
            <TouchableOpacity style={myStyles.saveButton} onPress={saveFruit} >
                <Text>Save</Text>
            </TouchableOpacity>

            {/* ปุ่มลบ */}
             <TouchableOpacity  style={myStyles.deleteButton} onPress={removeFruit} >
                <Text>Delete</Text>
            </TouchableOpacity>
            </View>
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
    headText:{
        fontSize:20,
        fontWeight:600
    },

    input: {
        width: "80%",
        borderWidth: 1,
        borderColor: "#A5D6A7",
        borderRadius: 10,
        padding: 10,
        fontSize: 16,
    },
    saveButton: {
        backgroundColor: "#4CAF50",
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 10,
        flexDirection:"row"
    },
    deleteButton: {
        backgroundColor: "#B52A0E",
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 10,
        flexDirection:"row"
    },
    card: {
        width: "85%",
        backgroundColor: "white",
        padding: 20,
        borderRadius: 15,
        alignItems: "center",
        shadowColor: "black",
        shadowOpacity: 0.15,
        shadowRadius: 15,
        elevation: 10,
        gap: 15,
    },
})