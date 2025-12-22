import { Flex, Paper, Text } from '@mantine/core';
import { ROLE } from 'pages/chat/constants';

interface MessageProps {
  role: ROLE;
  text: string;
}

const Message = ({ role, text }: MessageProps) => {
  return (
    <Flex w="100%" justify={role === ROLE.ASSISTANT ? 'flex-start' : 'flex-end'}>
      <Paper py="sm" px="md" radius="xl" bg={role === ROLE.ASSISTANT ? 'gray.1' : 'blue.1'} w="fit-content">
        <Text size="md">{text}</Text>
      </Paper>
    </Flex>
  );
};

export default Message;
