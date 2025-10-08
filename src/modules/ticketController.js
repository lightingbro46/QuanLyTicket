import { Op } from 'sequelize';
import { getAsyncLogger } from '../logger/asyncLogger';
import { Ticket } from '../db/index.js';

const log = getAsyncLogger('TicketController');

// 🟢 Create
export async function createTicket(req, res) {
    try {
        const { title, description, priority } = req.body;
        const ticket = await Ticket.create({ title, description, priority });
        log.info(`Ticket created with id=${ticket.id}`);
        res.json(ticket);
    } catch (err) {
        log.error(`Create failed: ${err.message}`);
        res.status(500).json({ error: err.message });
    }
}

// 🟡 Get list with pagination, filter, search
export async function getTickets(req, res) {
    try {
        let { page = 1, limit = 10, status = '', priority, search = '', sort_by = 'createdAt', order = 'DESC' } = req.query;

        const where = {};

        // --- Filter by multiple statuses ---
        if (status) {
            const statuses = status.split(',').map(s => s.trim());
            where.status = statuses.length > 1 ? { [Op.in]: statuses } : statuses[0];
        }
        // --- Filter by priority ---
        if (priority) where.priority = priority;
        // --- Search by title ---
        if (search) {
            where.title = {
                [Op.like]: `%${search}%`,
            };
        }
        // --- Pagination ---
        page = parseInt(page);
        limit = parseInt(limit);
        const offset = (page - 1) * limit;

        // --- Sorting ---
        const allowedSorts = ['id', 'title', 'status', 'createdAt', 'updatedAt'];
        const sortField = allowedSorts.includes(sort_by) ? sort_by : 'createdAt';
        const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

        const { count, rows } = await Ticket.findAndCountAll({
            where,
            order: [[sortField, sortOrder]],
            limit,
            offset,
        });

        log.debug(`List tickets page=${page}, limit=${limit}, total=${count}, filters=${JSON.stringify(where)}`);

        res.json({
            total: count,
            page,
            limit,
            total_pages: Math.ceil(count / limit),
            data: rows,
        });
    } catch (err) {
        log.error(`Fetch failed: ${err.message}`);
        res.status(500).json({ error: err.message });
    }
}

// 🔵 Get by ID
export async function getTicketById(req, res) {
    try {
        const { id } = req.params;
        const ticket = await Ticket.findByPk(id);
        if (!ticket) return res.status(404).json({ error: 'Not found' });
        res.json(ticket);
    } catch (err) {
        log.error(`Fetch by id failed: ${err.message}`);
        res.status(500).json({ error: err.message });
    }
}

// 🟠 Update
export async function updateTicket(req, res) {
    try {
        const { id } = req.params;
        const updates = req.body;
        const ticket = await Ticket.findByPk(id);
        if (!ticket) return res.status(404).json({ error: 'Not found' });

        await ticket.update(updates);
        log.info(`Ticket ${id} updated`);
        res.json(ticket);
    } catch (err) {
        log.error(`Update failed: ${err.message}`);
        res.status(500).json({ error: err.message });
    }
}

// 🔴 Delete
export async function deleteTicket(req, res) {
    try {
        const { id } = req.params;
        const ticket = await Ticket.findByPk(id);
        if (!ticket) return res.status(404).json({ error: 'Not found' });

        await ticket.destroy();
        log.info(`Ticket ${id} deleted`);
        res.json({ message: 'Deleted' });
    } catch (err) {
        log.error(`Delete failed: ${err.message}`);
        res.status(500).json({ error: err.message });
    }
}