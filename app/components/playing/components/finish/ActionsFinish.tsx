import { View } from 'react-native'

import ButtonFinish from './ButtonFinish'

import { playingStyles } from '../../../../styles/playing.styles'

import { ActionsFinishPropsType } from '../../../../types/game.types'

const ActionsFinish = ({ areErrors, continueHome, showErrors, isConnectionPlaying, isConnection, t }: ActionsFinishPropsType) => {
  return (
    <View style={[playingStyles.containerActionsFinish, {
      justifyContent: areErrors ? 'space-evenly' : 'center'
    }]}>
      {
        areErrors && (isConnectionPlaying || !isConnection) &&
        <ButtonFinish text={t("reviewErrors")} func={showErrors} disabled={false} />
      }
      <ButtonFinish text={t("continue")} func={continueHome} disabled={false} />
    </View>
  )
}

export default ActionsFinish