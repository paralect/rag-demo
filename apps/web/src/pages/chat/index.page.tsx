import { useState } from 'react';
import { NextPage } from 'next';
import { Flex } from '@mantine/core';

import ChatBox from './components/ChatBox';
import FilesLibrary from './components/FilesLibrary';

const Chat: NextPage = () => {
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);

  return (
    <Flex gap="md" justify="space-between" h="80vh">
      <FilesLibrary selectedFiles={selectedFiles} onSelectedFilesChange={setSelectedFiles} />

      <ChatBox selectedFileIds={selectedFiles} />
    </Flex>
  );
};

export default Chat;
