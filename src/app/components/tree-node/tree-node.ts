import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export interface TreeData {
  [key: string]: string[];
}

@Component({
  selector: 'app-tree-node',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tree-node.html',
  styleUrl: './tree-node.scss',
})
export class TreeNode {
  @Input() node!: string;
  @Input() tree!: TreeData;

  getChildren(): string[] {
    return this.tree[this.node] || [];
  }

  hasChildren(): boolean {
    const children = this.tree[this.node];
    return children !== undefined && children.length > 0;
  }
}
