/**
 * Facade for expo-linear-gradient.
 * We wrap it here so we only depend on the bare 'LinearGradient' import everywhere else, 
 * making it easier to swap out libraries in the future if needed.
 */
import { LinearGradient } from 'expo-linear-gradient';
export default LinearGradient;
