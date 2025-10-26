import { Component } from '@angular/core';
import { TreeData, TreeNode } from '../tree-node/tree-node';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tree',
  imports: [CommonModule, TreeNode],
  templateUrl: './tree.html',
  styleUrl: './tree.scss',
})
export class Tree {
  rootNode = 'a';
  
  treeData: TreeData = {
    'a': ['b', 'c'],
    'b': ['d', 'e'],
    'c': ['f', 'g'],
    'e': ['h', 'i'],
    'f': ['j', 'k']
  };
}
