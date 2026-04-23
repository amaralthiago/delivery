import { Injectable } from '@nestjs/common';

@Injectable()
export class BlacklistService {
  private blacklist = new Set<string>(); // 👈 armazena jti

  add(jti: string) {
    this.blacklist.add(jti); // 👈 adiciona token revogado
  }

  has(jti: string): boolean {
    return this.blacklist.has(jti); // 👈 verifica se está bloqueado
  }
}