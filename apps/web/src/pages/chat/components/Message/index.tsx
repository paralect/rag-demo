import { Flex, Loader, Paper } from '@mantine/core';
import { ROLE } from 'pages/chat/types';
import ReactMarkdown from 'react-markdown';

interface MessageProps {
  role: ROLE;
  text?: string;
  isLoading?: boolean;
}

const Message = ({ role, text, isLoading }: MessageProps) => {
  return (
    <Flex w="100%" justify={role === ROLE.ASSISTANT ? 'flex-start' : 'flex-end'}>
      <Paper py={0} px="md" radius="xl" bg={role === ROLE.ASSISTANT ? 'gray.1' : 'blue.1'} w="fit-content">
        {isLoading ? <Loader size="xs" type="dots" /> : <ReactMarkdown>{text}</ReactMarkdown>}
      </Paper>
    </Flex>
  );
};

export default Message;
