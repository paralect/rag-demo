import { Button, Group, Paper, ScrollArea, Stack, Textarea, Title } from '@mantine/core';
import { IconSend } from '@tabler/icons-react';
import { ROLE } from 'pages/chat/constants';

import Message from '../Message';

const ChatBox = () => {
  return (
    <Paper w="70%" p="md" h="100wh">
      <Stack justify="space-between" h="100%">
        <Stack gap="xl">
          <Title order={3}>Chat Box</Title>

          <ScrollArea flex={1}>
            <Stack>
              <Message role={ROLE.ASSISTANT} text="Ask me about your files." />

              <Message role={ROLE.USER} text="Summarize the contract." />
            </Stack>
          </ScrollArea>
        </Stack>

        <Group>
          <Textarea
            size="md"
            placeholder="Ask a question about your documents..."
            autosize
            minRows={1}
            style={{ flex: 1 }}
          />

          <Stack justify="flex-end" h="100%">
            <Button variant="light" color="blue" rightSection={<IconSend size={16} />}>
              Send
            </Button>
          </Stack>
        </Group>
      </Stack>
    </Paper>
  );
};

export default ChatBox;
