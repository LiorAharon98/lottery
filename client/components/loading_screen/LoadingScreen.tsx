import { ActivityIndicator, Pressable, StyleSheet, Text, View, Modal } from "react-native";
import { useDataProvider } from "../../context/Data";
import { useState, useEffect } from "react";

const LoadingScreen = () => {
  const [toggleModal, setToggleModal] = useState<boolean>(false);
  const { changeLanguage, fetchAllLottery } = useDataProvider();
  const handleFunc = async () => {
    try {
      setToggleModal(true);
      await fetchAllLottery();
      setToggleModal(false);
    } catch (e) {
      setToggleModal(false);
      alert('Server error')
    }
  };
  useEffect(() => {
    handleFunc();
  }, []);
  const onToggleModal = () => {
    setToggleModal(true);
  };
  return (
    <>
      <Modal visible={toggleModal}>
        <Pressable style={styles.pressable_container} onPress={onToggleModal}>
          <View style={styles.container}>
            <ActivityIndicator size={"large"} color="rgb(55, 103, 255)" />
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

export default LoadingScreen;

const styles = StyleSheet.create({
  pressable_container: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
  },
  container: {
    borderRadius: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    height: 120,
  },
  text: {
    color: "rgb(55, 185, 255)",
    margin: 20,
    fontSize: 22,
  },
});
