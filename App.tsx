import React, { useState } from "react";
import { View, Text, Button, PermissionsAndroid, PermissionStatus, StyleSheet } from "react-native";

const App = () => {
  const [status, setStatus] = useState<PermissionStatus | string>("Unknown1");

  const requestLocationPermission = async () => {
    try {
        const result = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: "Location Permission",
            message: "This app needs access to your location.",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          }
        );
        setStatus(result);
      } catch (err) {
      console.warn(err);
      setStatus("error");
    }
  };

  const checkLocationPermission = async () => {
    try {
        const result = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        setStatus(result ? "granted" : "denied");
      } catch (err) {
      console.warn(err);
      setStatus("error");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Location Permission Example</Text>
      <Text style={styles.status}>Current Status: {status}</Text>

      <View style={styles.buttonContainer}>
        <Button title="Check Permission" onPress={checkLocationPermission} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Request Permission" onPress={requestLocationPermission} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 16 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  status: { fontSize: 16, marginBottom: 20 },
  buttonContainer: { marginVertical: 8, width: "80%" },
});

export default App;
