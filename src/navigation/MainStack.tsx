import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './BottomBar';
import ServiceListingScreen from '../screens/Services/ServiceListingScreen';
import MarketplaceScreen from '../screens/MarketPlace/MarketPlaceScreen';
import ProductDetailScreen from '../screens/ProductDetails/ProductDetailScreen';
import AgentProfileScreen from '../screens/Agents/AgentsProfileScreent';
import SendInquiryScreen from '../screens/SendInquiry/SendInquiryScreen';

const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="MainTabs" component={BottomTabs} />
      <Stack.Screen name="ServiceListing" component={ServiceListingScreen} />
      <Stack.Screen name="MarketPlace" component={MarketplaceScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="AgentProfile" component={AgentProfileScreen} />
      <Stack.Screen name="SendInquiry" component={SendInquiryScreen} />
    </Stack.Navigator>
  );
};

export default MainStack;
