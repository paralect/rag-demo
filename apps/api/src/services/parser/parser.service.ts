import mammoth from 'mammoth';
import { extname } from 'node:path';
import { PDFParse } from 'pdf-parse';

class ParserService {
  async parse(filePath: string, originalName: string): Promise<string> {
    const ext = extname(originalName).toLowerCase();

    switch (ext) {
      case '.pdf':
        return this.parsePdf(filePath);
      case '.docx':
        return this.parseDocx(filePath);
      default:
        throw new Error(`Unsupported file type: ${ext}`);
    }
  }

  private async parsePdf(filePath: string): Promise<string> {
    try {
      const parser = new PDFParse({ url: filePath });
      const result = await parser.getText();

      return result.text || '';
    } catch (error) {
      throw new Error(`Failed to parse PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private async parseDocx(filePath: string): Promise<string> {
    try {
      const result = await mammoth.extractRawText({ path: filePath });

      return result.value || '';
    } catch (error) {
      throw new Error(`Failed to parse DOCX: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export default new ParserService();
