import { KnowledgeProps } from "./type";

export const Knowledge = ({ text }: KnowledgeProps) => {
  return (
    <span className="border border-[#0bceaf] p-1">{text}</span>
  );
}   