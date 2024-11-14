import { NavigationRef } from "../../../constants/DIMENSIONS";

const getCurrentRoute = (screenName: string) => NavigationRef?.current?.getCurrentRoute()?.name == screenName

export default getCurrentRoute