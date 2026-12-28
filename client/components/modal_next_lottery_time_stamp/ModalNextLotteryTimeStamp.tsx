import { StyleSheet, View, Pressable, Modal } from "react-native";
import NextLotteryTimeStamp from "../next_lottery_time_stamp/NextLotteryTimeStamp";
import UserOptionIcon from "../user_option_icon/UserOptionIcon";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import React, { useState } from "react";

const ModalNextLotteryTimeStamp = () => {
  const [toggleModal, setToggleModal] = useState<boolean>(false);
  const handlePress = () => {
    setToggleModal((prev) => !prev);
  };
  return (
    <View>
      {!toggleModal && (
        <UserOptionIcon backgroundColor="rgb(116, 166, 247)" onPress={handlePress} text="Next lottery">
          <FontAwesome name="dollar" size={30} color="white" />
        </UserOptionIcon>
      )}
      <Modal backdropColor="white" visible={toggleModal}>
        <Pressable onPress={handlePress}>
          <NextLotteryTimeStamp />
        </Pressable>
      </Modal>
    </View>
  );
};

export default ModalNextLotteryTimeStamp;

const styles = StyleSheet.create({});
