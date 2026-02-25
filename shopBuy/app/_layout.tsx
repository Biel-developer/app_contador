import { useState } from "react";
import { Text, StyleSheet, View, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {

  const [countXbox, setCountXbox] = useState(0)
  const [countController, setCountController] = useState(0)
  const [countHeadSet, setCountHeadSet] = useState(0)
  const PriceXbox = 2555
  const PriceController = 394
  const PriceHeadSet = 784

  const PriceTotalXbox = PriceXbox * countXbox
  const PriceTotalController = PriceController * countController
  const PriceTotalHeadSet = PriceHeadSet * countHeadSet

  function AddCountXbox() {
    setCountXbox(countXbox + 1)
    PriceTotalXbox
  }

  function ReduceCountXbox() {
    setCountXbox(countXbox - 1)
    if (countXbox <= 1) {
      setCountXbox(countXbox + 0)
    }
  }

  function AddCountController() {
    setCountController(countController + 1)
    PriceTotalController
  }

  function ReduceCountController() {
    setCountController(countController - 1)
    if (countController <= 1) {
      setCountController(countController + 0)
    }
  }

  function AddCountHeadset() {
    setCountHeadSet(countHeadSet + 1)
    PriceTotalHeadSet
  }

  function ReduceCountHeadset() {
    setCountHeadSet(countHeadSet - 1)
    if (countHeadSet <= 1) {
      setCountHeadSet(countHeadSet + 0)
    }
  }

  return (
    <SafeAreaView style={style.container}>
      <Text style={style.Text}>Meu Carrinho</Text>

      <View style={style.CardContainer}>
        <View style={style.ProductContainer}>
          <View style={style.ImageContainer}>
            <Image style={style.image} source={require('../assets/images/xboxseriesx.png')} />
          </View>
          <View style={style.TextContainer}>
            <Text style={style.TextProductXbox}>Xbox series X</Text>
            <Text style={style.TextProductStorage}>1TB</Text>
            <Text style={style.TextProductPrice}>{PriceTotalXbox.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Text>
          </View>
          <View style={style.CountProduct}>
            <TouchableOpacity style={style.MinProduct} onPress={ReduceCountXbox}>
              <Text style={style.TextProduct}>-</Text>
            </TouchableOpacity>
            <Text style={style.TextCount}>{countXbox}</Text>
            <TouchableOpacity style={style.MaxProduct} onPress={AddCountXbox}>
              <Text style={style.TextProduct}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={style.ProductContainer}>
          <View style={style.ImageContainer}>
            <Image style={style.image} source={require('../assets/images/wirelessController.png')} />
          </View>
          <View style={style.TextContainer}>
            <Text style={style.TextProductXbox}>Xbox series X</Text>
            <Text style={style.TextProductStorage}>Blue</Text>
            <Text style={style.TextProductPrice}>{PriceTotalController.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Text>
          </View>
          <View style={style.CountProduct}>
            <TouchableOpacity style={style.MinProduct} onPress={ReduceCountController}>
              <Text style={style.TextProduct}>-</Text>
            </TouchableOpacity>
            <Text style={style.TextCount}>{countController}</Text>
            <TouchableOpacity style={style.MaxProduct} onPress={AddCountController}>
              <Text style={style.TextProduct}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={style.ProductContainer}>
          <View style={style.ImageContainer}>
            <Image style={style.image} source={require('../assets/images/razerKairaPro.png')} />
          </View>
          <View style={style.TextContainer}>
            <Text style={style.TextProductXbox}>Xbox series X</Text>
            <Text style={style.TextProductStorage}>Green</Text>
            <Text style={style.TextProductPrice}>{PriceTotalHeadSet.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Text>
          </View>
          <View style={style.CountProduct}>
            <TouchableOpacity style={style.MinProduct} onPress={ReduceCountHeadset}>
              <Text style={style.TextProduct}>-</Text>
            </TouchableOpacity>
            <Text style={style.TextCount}>{countHeadSet}</Text>
            <TouchableOpacity style={style.MaxProduct} onPress={AddCountHeadset}>
              <Text style={style.TextProduct}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={style.cardButton}>
        <TouchableOpacity style={style.Button}>
          <Text style={style.TextButton}>Adicionar ao Carrinho</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    margin: 25
  },
  Text: {
    color: "#fff",
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 5,
    marginBottom: 35
  },
  ImageContainer: {
    backgroundColor: "#fff",
    padding: 5,
    borderRadius: 18
  },
  image: {
    width: 104,
    height: 109
  },
  TextProduct: {
    color: "#fff"
  },
  CardContainer: {
    gap: 25
  },
  ProductContainer: {
    flexDirection: "row",
    width: "100%",
  },
  TextContainer: {
    justifyContent: "space-between",
    paddingLeft: 15
  },
  CountProduct: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 10,
  },
  TextProductXbox: {
    color: "#fff",
    fontSize: 25,
    fontWeight: "bold",
  },
  TextProductStorage: {
    color: "rgba(255, 255, 255, 0.35)",
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 15
  },
  TextProductPrice: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  MinProduct: {
    padding: 6,
    alignItems: "center",
    width: 30,
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#ffffff74",
    borderRadius: 5
  },
  MaxProduct: {
    padding: 6,
    alignItems: "center",
    width: 30,
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 5
  },
  TextCount: {
    color: "#fff",
    marginBottom: 6
  },
  cardButton:{
    width: "100%",
    marginTop: 45
  },
  Button:{
    backgroundColor: "#0044ff",
    width: "100%",
    padding: 15,
    borderRadius: 15
  },
  TextButton:{
    color: "#fff",
    textAlign: "center",
    fontSize: 25,
    fontWeight: "bold"
  },
});