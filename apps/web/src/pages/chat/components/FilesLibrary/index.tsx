import { Badge, Button, Checkbox, Flex, Group, Paper, ScrollArea, Stack, Text, Title } from '@mantine/core';
import { Dropzone } from '@mantine/dropzone';
import { IconTrash } from '@tabler/icons-react';

const FilesLibrary = () => {
  return (
    <Paper w="30%" p="md" h="100wh">
      <Stack justify="space-between" h="100%">
        <Stack gap="xl">
          <Title order={3}>Files Library</Title>

          <Dropzone onDrop={() => {}} multiple>
            <Text ta="center" size="sm">
              Drag files here or click to upload
            </Text>
          </Dropzone>

          <ScrollArea>
            <Stack gap="0">
              <Group justify="space-between">
                <Checkbox label="contract.pdf" />

                <Flex align="center" gap="0">
                  <Badge color="green">ready</Badge>

                  <Button variant="transparent" color="red" size="xs" onClick={() => {}}>
                    <IconTrash size={16} />
                  </Button>
                </Flex>
              </Group>

              <Group justify="space-between">
                <Checkbox label="notes.txt" />

                <Flex align="center" gap="0">
                  <Badge color="yellow">processing</Badge>

                  <Button variant="transparent" color="red" size="xs" onClick={() => {}}>
                    <IconTrash size={16} />
                  </Button>
                </Flex>
              </Group>

              <Group justify="space-between">
                <Checkbox label="spec.docx" />

                <Flex align="center" gap="0">
                  <Badge color="red">error</Badge>

                  <Button variant="transparent" color="red" size="xs" onClick={() => {}}>
                    <IconTrash size={16} />
                  </Button>
                </Flex>
              </Group>
            </Stack>
          </ScrollArea>
        </Stack>

        <Button variant="light" color="red">
          Clear library
        </Button>
      </Stack>
    </Paper>
  );
};

export default FilesLibrary;
