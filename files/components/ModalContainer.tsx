import {
  Modal,
  ModalProps,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import React, {ReactNode} from 'react';
import PredefinedStyles from './Utilities/styles/PredefinedStyles';
import {COLORS, DIMENSIONS} from '../constants';
import AppIcon from './Utilities/AppIcon';
import AppText, { AppTextProps } from './Utilities/AppText';
import useAppTheme from './Hooks/useAppTheme';

type ModalContainerProps = {
  openModal: boolean;
  handleModal: () => void;
  backDropStyle?: ViewStyle;
  mainViewStyle?: ViewStyle;
  headerContainerStyle?: ViewStyle;
  modalProps?: ModalProps;
  closeButton?: boolean;
  heading?: string;
  children: ReactNode;
  position?: 'top' | 'center' | 'bottom';
  headerTextDetails?: Partial<AppTextProps>
};

const ModalContainer = ({
  openModal,
  handleModal,
  backDropStyle,
  mainViewStyle,
  headerContainerStyle,
  modalProps,
  closeButton = true,
  heading = '',
  position = 'center',
  children,
  headerTextDetails,
}: ModalContainerProps) => {
  const {BACKGROUND_THEME, TEXT_THEME, SECONDARY_BACKGROUND_THEME} =
    useAppTheme();
  return (
    <Modal
      visible={openModal}
      onRequestClose={handleModal}
      animationType="slide"
      transparent
      {...modalProps}>
      <View
        style={[
          PredefinedStyles.FlexCenter,
          {
            backgroundColor: COLORS.MODAL_BACKGROUND,
            justifyContent:
              position == 'top'
                ? 'flex-start'
                : position == 'center'
                ? 'center'
                : 'flex-end',
          },
          backDropStyle,
        ]}>
        <View
          style={[
            styles.whiteContainer,
            {
              width: DIMENSIONS.SCREEN_WIDTH * 0.8,
              height: DIMENSIONS.SCREEN_WIDTH * 0.8,
              backgroundColor: BACKGROUND_THEME,
            },
            mainViewStyle,
          ]}>
          <View
            style={[
              PredefinedStyles.rowStyle,
              {justifyContent: 'space-between'},
              headerContainerStyle
            ]}>
            <View style={{width: 20}} />
            <AppText type="Heading" value={heading} {...headerTextDetails} />
            {closeButton ? (
              <AppIcon
                name="close"
                size={20}
                type="AntDesign"
                color={TEXT_THEME}
              />
            ) : (
              <View style={{width: 20}} />
            )}
          </View>
          {children}
        </View>
      </View>
    </Modal>
  );
};

export default ModalContainer;

const styles = StyleSheet.create({
  whiteContainer: {
    padding: 10,
    borderRadius: 10,
  },
});
