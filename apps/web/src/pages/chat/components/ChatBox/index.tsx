import { useEffect, useState } from 'react';
import { Button, Group, Paper, ScrollArea, Stack, Textarea, Title } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconSend } from '@tabler/icons-react';
import { MessageType, ROLE } from 'pages/chat/types';

import { chatApi } from 'resources/chat';

import { ChatParams } from 'types';

import Message from '../Message';

interface ChatBoxProps {
  selectedFileIds: string[];
}

const ChatBox = ({ selectedFileIds }: ChatBoxProps) => {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [prompt, setPrompt] = useState<string>('');
  const { mutate, data, isPending } = chatApi.useGenerateContent<ChatParams>();

  const handleSend = () => {
    if (prompt.trim()) {
      if (!selectedFileIds.length) {
        notifications.show({
          title: 'Error',
          message: 'Please select at least one file in Files Library',
          color: 'red',
        });
        return;
      }

      setMessages([...messages, { role: ROLE.USER, text: prompt }]);

      const recentMessages = messages.slice(-6);
      mutate({
        content: prompt,
        selectedFileIds: selectedFileIds.length > 0 ? selectedFileIds : undefined,
        recentMessages: recentMessages.map((m) => ({ role: m.role, text: m.text })),
      });
      setPrompt('');
    }
  };

  useEffect(() => {
    if (data && !!messages.length) {
      setMessages([...messages, { role: ROLE.ASSISTANT, text: data ?? '' }]);
    }
  }, [data]);

  return (
    <Paper w="70%" p="md">
      <Stack justify="space-between" h="100%">
        <Stack gap="xl">
          <Title order={3}>Chat Box</Title>

          <ScrollArea flex={1} mah="60vh" p={20}>
            <Stack>
              <Message role={ROLE.ASSISTANT} text="Ask me about your files." />

              {!!messages.length &&
                messages.map((message) => <Message key={message.text} role={message.role} text={message.text} />)}

              {isPending && <Message role={ROLE.ASSISTANT} isLoading={isPending} />}
            </Stack>
          </ScrollArea>
        </Stack>

        <Group>
          <Textarea
            placeholder="Ask a question about your documents..."
            autosize
            minRows={1}
            maxRows={2}
            style={{ flex: 1 }}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isPending}
          />

          <Stack justify="flex-end" h="100%">
            <Button
              variant="light"
              color="blue"
              rightSection={<IconSend size={16} />}
              onClick={handleSend}
              disabled={isPending}
            >
              Send
            </Button>
          </Stack>
        </Group>
      </Stack>
    </Paper>
  );
};

export default ChatBox;
