import React from "react";
import { Text, View } from "react-native";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
} from "@expo/vector-icons";

interface TabIconProps {
  color: string;
  name: string;
  focused: boolean;
  icon: React.ReactNode;
}

const TabIcon = ({ icon, color, name, focused }: TabIconProps) => {
  return (
    <View style={{ alignItems: "center", justifyContent: "center" }}>
      {icon}
      <Text
        style={{
          fontSize: 10,
          marginTop: 4,
          color: focused ? "#FFA001" : color,
        }}
      >
        {name}
      </Text>
    </View>
  );
};

export default function StudentTabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#FFA001",
        tabBarInactiveTintColor: "#CDCDE0",
        tabBarStyle: {
          backgroundColor: "#161622",
          borderTopColor: "#222232",
          height: 70,
          paddingBottom: insets.bottom + 10,
          paddingTop: 8,
        },
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="Home"
              color={color}
              focused={focused}
              icon={<Ionicons name="home-outline" size={24} color={color} />}
            />
          ),
        }}
      />

      {/* STATUS */}
      <Tabs.Screen
        name="viewStatus"
        options={{
          title: "Status",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="Status"
              color={color}
              focused={focused}
              icon={<Ionicons name="time-outline" size={24} color={color} />}
            />
          ),
        }}
      />

      {/* REPORT */}
      <Tabs.Screen
        name="reportIssue"
        options={{
          title: "Report",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="Report"
              color={color}
              focused={focused}
              icon={<MaterialIcons name="report-problem" size={24} color={color} />}
            />
          ),
        }}
      />

      {/* COMMUNITY */}
      <Tabs.Screen
        name="publicForum"
        options={{
          title: "Community",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="Community"
              color={color}
              focused={focused}
              icon={<FontAwesome5 name="users" size={22} color={color} />}
            />
          ),
        }}
      />

      {/* MORE */}
      <Tabs.Screen
        name="more"
        options={{
          title: "More",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="More"
              color={color}
              focused={focused}
              icon={<Ionicons name="menu-outline" size={26} color={color} />}
            />
          ),
        }}
      />
    </Tabs>
  );
}
