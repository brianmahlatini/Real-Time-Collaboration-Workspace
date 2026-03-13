import { Draggable, Droppable } from "react-beautiful-dnd";
import { Card, List } from "../../types/workspace";
import { CardItem } from "./CardItem";

export const ListColumn = ({
  list,
  cards,
  index
}: {
  list: List;
  cards: Card[];
  index: number;
}) => {
  return (
    <div className="flex h-full w-[320px] flex-col gap-3 rounded-3xl border border-white/70 bg-white/40 p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink">{list.title}</h3>
        <span className="rounded-full bg-black/5 px-2 py-1 text-xs font-semibold text-black/50">
          {list.cardIds.length}
        </span>
      </div>
      <Droppable droppableId={list.id} type="CARD">
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="flex flex-1 flex-col gap-3"
          >
            {cards.map((card, cardIndex) => (
              <Draggable key={card.id} draggableId={card.id} index={cardIndex}>
                {(dragProvided) => (
                  <div ref={dragProvided.innerRef} {...dragProvided.draggableProps} {...dragProvided.dragHandleProps}>
                    <CardItem card={card} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};
