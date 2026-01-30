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

export default function AdminTabLayout() {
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
      {/* DASHBOARD */}
      <Tabs.Screen
        name="adminDashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="Dashboard"
              color={color}
              focused={focused}
              icon={<Ionicons name="speedometer-outline" size={24} color={color} />}
            />
          ),
        }}
      />

      {/* ISSUES */}
      <Tabs.Screen
        name="issues"
        options={{
          title: "Issues",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="Issues"
              color={color}
              focused={focused}
              icon={<MaterialIcons name="bug-report" size={24} color={color} />}
            />
          ),
        }}
      />

      {/* ASSIGN */}
      <Tabs.Screen
        name="assign"
        options={{
          title: "Assign",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="Assign"
              color={color}
              focused={focused}
              icon={<FontAwesome5 name="tasks" size={22} color={color} />}
            />
          ),
        }}
      />

      {/* ANNOUNCEMENTS */}
      <Tabs.Screen
        name="makeAnnouncements"
        options={{
          title: "Announcements",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="Announce"
              color={color}
              focused={focused}
              icon={<Ionicons name="megaphone-outline" size={24} color={color} />}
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
