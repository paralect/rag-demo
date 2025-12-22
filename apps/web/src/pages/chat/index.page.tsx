import { NextPage } from 'next';
import { Flex } from '@mantine/core';

import ChatBox from './components/ChatBox';
import FilesLibrary from './components/FilesLibrary';

const Chat: NextPage = () => {
  return (
    <Flex gap="md" justify="space-between" h="80vh">
      <FilesLibrary />

      <ChatBox />
    </Flex>
  );
};

export default Chat;
